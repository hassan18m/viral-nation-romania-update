import { Component, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [MatIconModule],
  template: `
    @if (isBrowser && isFinePointer()) {
      <div
        class="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        [style.transform]="'translate3d(' + x() + 'px, ' + y() + 'px, 0) translate(-50%, -50%)'"
      >
        <mat-icon
          class="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-200 ease-[cubic-bezier(0.25,0.9,0.3,1)] -scale-x-100"
          [class.text-orange-500]="isHovering()"
          [class.drop-shadow-[0_0_16px_rgba(249,115,22,1)]]="isHovering()"
          [class.scale-110]="isHovering()"
          style="font-size: 28px; width: 28px; height: 28px;"
        >
          rocket_launch
        </mat-icon>
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class CursorComponent implements OnInit, OnDestroy {
  readonly x = signal(-100);
  readonly y = signal(-100);
  readonly isHovering = signal(false);
  readonly isFinePointer = signal(false);
  isBrowser: boolean;

  private readonly mouseMoveListener: (e: MouseEvent) => void;
  private readonly mouseOverListener: (e: MouseEvent) => void;
  private readonly platformId = inject(PLATFORM_ID);

  private animationFrameId: number | null = null;
  private targetX = -100;
  private targetY = -100;
  private currentX = -100;
  private currentY = -100;
  private readonly smoothing = 0.2;

  constructor() {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.mouseMoveListener = this.onMouseMove.bind(this);
    this.mouseOverListener = this.onMouseOver.bind(this);
  }

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isFinePointer.set(isFinePointer && !prefersReducedMotion);

    if (this.isFinePointer()) {
      document.addEventListener('mousemove', this.mouseMoveListener, { passive: true });
      document.addEventListener('mouseover', this.mouseOverListener, { passive: true });
      this.animationFrameId = requestAnimationFrame(this.animateCursor);

      document.body.style.cursor = 'none';

      const style = document.createElement('style');
      style.id = 'custom-cursor-style';
      style.innerHTML = `
        * { cursor: none !important; }
      `;
      document.head.appendChild(style);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser && this.isFinePointer()) {
      document.removeEventListener('mousemove', this.mouseMoveListener);
      document.removeEventListener('mouseover', this.mouseOverListener);
      document.body.style.cursor = '';

      const style = document.getElementById('custom-cursor-style');
      if (style) {
        style.remove();
      }
    }

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private onMouseMove(event: MouseEvent): void {
    this.targetX = event.clientX;
    this.targetY = event.clientY;
  }

  private onMouseOver(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .group');
    this.isHovering.set(!!isInteractive);
  }

  private animateCursor = (): void => {
    this.currentX += (this.targetX - this.currentX) * this.smoothing;
    this.currentY += (this.targetY - this.currentY) * this.smoothing;

    this.x.set(this.currentX);
    this.y.set(this.currentY);

    this.animationFrameId = requestAnimationFrame(this.animateCursor);
  };
}
