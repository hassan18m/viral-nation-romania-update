import { Component, signal, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    @if (isBrowser && isFinePointer()) {
      <div 
        class="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-100 ease-out flex items-center justify-center"
        [style.transform]="'translate3d(' + x() + 'px, ' + y() + 'px, 0) translate(-50%, -50%)'"
      >
        <mat-icon 
          class="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-colors duration-300 -scale-x-100"
          [class.text-orange-500]="isHovering()"
          [class.drop-shadow-[0_0_16px_rgba(249,115,22,1)]]="isHovering()"
          [class.animate-pulse]="isHovering()"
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
  `]
})
export class CursorComponent implements OnInit, OnDestroy {
  x = signal(-100);
  y = signal(-100);
  isHovering = signal(false);
  isBrowser: boolean;
  isFinePointer = signal(false);

  private mouseMoveListener: (e: MouseEvent) => void;
  private mouseOverListener: (e: MouseEvent) => void;
  private platformId = inject(PLATFORM_ID);

  constructor() {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    this.mouseMoveListener = this.onMouseMove.bind(this);
    this.mouseOverListener = this.onMouseOver.bind(this);
  }

  ngOnInit() {
    if (this.isBrowser) {
      // Check if device has a fine pointer (mouse)
      const mediaQuery = window.matchMedia('(pointer: fine)');
      this.isFinePointer.set(mediaQuery.matches);

      if (this.isFinePointer()) {
        document.addEventListener('mousemove', this.mouseMoveListener, { passive: true });
        document.addEventListener('mouseover', this.mouseOverListener, { passive: true });
        
        // Hide default cursor on body when custom cursor is active
        document.body.style.cursor = 'none';
        
        // Add a style tag to hide cursor on interactive elements
        const style = document.createElement('style');
        style.id = 'custom-cursor-style';
        style.innerHTML = `
          * { cursor: none !important; }
        `;
        document.head.appendChild(style);
      }
    }
  }

  ngOnDestroy() {
    if (this.isBrowser && this.isFinePointer()) {
      document.removeEventListener('mousemove', this.mouseMoveListener);
      document.removeEventListener('mouseover', this.mouseOverListener);
      document.body.style.cursor = '';
      
      const style = document.getElementById('custom-cursor-style');
      if (style) {
        style.remove();
      }
    }
  }

  private onMouseMove(e: MouseEvent) {
    this.x.set(e.clientX);
    this.y.set(e.clientY);
  }

  private onMouseOver(e: MouseEvent) {
    const target = e.target as HTMLElement;
    // Check if hovering over an interactive element
    const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .group');
    this.isHovering.set(!!isInteractive);
  }
}
