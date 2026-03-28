import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HeroBackgroundComponent } from './components/hero-background/hero-background.component';
import { CursorComponent } from './components/cursor/cursor.component';
import { SITE_CONTENT } from './data/content';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatIconModule, ReactiveFormsModule, HeroBackgroundComponent, CursorComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements AfterViewInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly document = inject(DOCUMENT);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly headerClearance = 16;
  private revealObserver: IntersectionObserver | null = null;
  private revealSetupFrame: number | null = null;
  private headerResizeObserver: ResizeObserver | null = null;
  private anchorClickListener: ((event: MouseEvent) => void) | null = null;
  private scrollAnimationFrame: number | null = null;
  private scrollInterruptListener: (() => void) | null = null;
  private keydownInterruptListener: ((event: KeyboardEvent) => void) | null = null;
  private resizeListener: (() => void) | null = null;

  readonly talents = SITE_CONTENT.talents;
  readonly partners = SITE_CONTENT.partners;
  readonly headerContent = SITE_CONTENT.header;
  readonly heroContent = SITE_CONTENT.hero;
  readonly servicesContent = SITE_CONTENT.services;
  readonly aboutContent = SITE_CONTENT.about;
  readonly talentsContent = SITE_CONTENT.talentsSection;
  readonly partnersContent = SITE_CONTENT.partnersSection;
  readonly contactContent = SITE_CONTENT.contact;
  readonly footerContent = SITE_CONTENT.footer;
  readonly ctaContent = SITE_CONTENT.cta;

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', Validators.required],
  });

  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  readonly submitError = signal(false);
  readonly isScrolled = signal(false);
  readonly isMobileMenuOpen = signal(false);

  ngAfterViewInit(): void {
    this.viewportScroller.setOffset(() => [0, this.getHeaderOffset()]);
    this.setupAnchorNavigation();
    this.setupHeaderOffsetSync();
    this.syncHeaderOffset();
    this.syncInitialHashNavigation();
    this.setupRevealObserver();
  }

  ngOnDestroy(): void {
    this.teardownAnchorNavigation();
    this.cancelScrollAnimation();
    this.teardownHeaderOffsetSync();

    if (this.revealSetupFrame !== null) {
      cancelAnimationFrame(this.revealSetupFrame);
      this.revealSetupFrame = null;
    }

    this.revealObserver?.disconnect();
    this.revealObserver = null;
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(false);
    this.submitSuccess.set(false);

    // Simulate API call
    setTimeout(() => {
      this.isSubmitting.set(false);
      // Simulate success
      this.submitSuccess.set(true);
      this.contactForm.reset();

      // Reset success message after 5 seconds
      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 5000);
    }, 1500);
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  private setupAnchorNavigation(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.anchorClickListener = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) {
        return;
      }

      const id = decodeURIComponent(href.slice(1));
      const section = this.document.getElementById(id);
      if (!section) {
        return;
      }

      event.preventDefault();
      if (window.location.hash !== href) {
        history.pushState(null, '', href);
      }
      this.scrollToAnchor(section);
    };

    this.document.addEventListener('click', this.anchorClickListener);
  }

  private teardownAnchorNavigation(): void {
    if (!this.anchorClickListener || typeof window === 'undefined') {
      return;
    }

    this.document.removeEventListener('click', this.anchorClickListener);
    this.anchorClickListener = null;
  }

  private scrollToAnchor(section: HTMLElement): void {
    if (typeof window === 'undefined') {
      return;
    }

    const top = this.getAnchorScrollTop(section);

    if (this.prefersReducedMotion()) {
      this.viewportScroller.scrollToPosition([0, top]);
      return;
    }

    this.animateWindowScroll(top);
  }

  private animateWindowScroll(targetTop: number): void {
    this.cancelScrollAnimation();
    this.bindScrollInterruptors();

    const [startLeft, startTop] = this.viewportScroller.getScrollPosition();
    const distance = targetTop - startTop;

    if (Math.abs(distance) < 4) {
      this.viewportScroller.scrollToPosition([startLeft, targetTop]);
      this.unbindScrollInterruptors();
      return;
    }

    const duration = Math.min(1520, Math.max(860, Math.abs(distance) * 0.8));
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / duration);
      const easedProgress = this.solveCubicBezier(progress, 0.22, 1, 0.36, 1);

      this.viewportScroller.scrollToPosition([startLeft, startTop + distance * easedProgress]);

      if (progress < 1) {
        this.scrollAnimationFrame = requestAnimationFrame(step);
      } else {
        this.scrollAnimationFrame = null;
        this.unbindScrollInterruptors();
      }
    };

    this.scrollAnimationFrame = requestAnimationFrame(step);
  }

  private cancelScrollAnimation(): void {
    if (this.scrollAnimationFrame !== null) {
      cancelAnimationFrame(this.scrollAnimationFrame);
      this.scrollAnimationFrame = null;
    }

    this.unbindScrollInterruptors();
  }

  private syncInitialHashNavigation(): void {
    if (typeof window === 'undefined' || !window.location.hash) {
      return;
    }

    const id = decodeURIComponent(window.location.hash.slice(1));
    const section = this.document.getElementById(id);
    if (!section) {
      return;
    }

    requestAnimationFrame(() => this.scrollToAnchor(section));
  }

  private bindScrollInterruptors(): void {
    if (this.scrollInterruptListener || this.keydownInterruptListener) {
      return;
    }

    this.scrollInterruptListener = () => this.cancelScrollAnimation();
    this.keydownInterruptListener = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', 'Space'].includes(event.code)) {
        this.cancelScrollAnimation();
      }
    };

    window.addEventListener('wheel', this.scrollInterruptListener, { passive: true });
    window.addEventListener('touchstart', this.scrollInterruptListener, { passive: true });
    window.addEventListener('mousedown', this.scrollInterruptListener);
    window.addEventListener('keydown', this.keydownInterruptListener);
  }

  private unbindScrollInterruptors(): void {
    if (this.scrollInterruptListener) {
      window.removeEventListener('wheel', this.scrollInterruptListener);
      window.removeEventListener('touchstart', this.scrollInterruptListener);
      window.removeEventListener('mousedown', this.scrollInterruptListener);
      this.scrollInterruptListener = null;
    }

    if (this.keydownInterruptListener) {
      window.removeEventListener('keydown', this.keydownInterruptListener);
      this.keydownInterruptListener = null;
    }
  }

  private setupHeaderOffsetSync(): void {
    const currentWindow = this.document.defaultView;
    if (!currentWindow) {
      return;
    }

    const header = this.getHeaderElement();
    if (!header) {
      return;
    }

    const resizeObserverConstructor = (globalThis as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver;
    if (resizeObserverConstructor) {
      this.headerResizeObserver = new resizeObserverConstructor(() => this.syncHeaderOffset());
      this.headerResizeObserver.observe(header);
      return;
    }

    this.resizeListener = () => this.syncHeaderOffset();
    currentWindow.addEventListener('resize', this.resizeListener, { passive: true });
  }

  private teardownHeaderOffsetSync(): void {
    this.headerResizeObserver?.disconnect();
    this.headerResizeObserver = null;

    const currentWindow = this.document.defaultView;
    if (this.resizeListener && currentWindow) {
      currentWindow.removeEventListener('resize', this.resizeListener);
      this.resizeListener = null;
    }
  }

  private syncHeaderOffset(): void {
    if (!this.document?.documentElement) {
      return;
    }

    this.document.documentElement.style.setProperty('--header-offset', `${this.getHeaderOffset()}px`);
  }

  private setupRevealObserver(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    if (this.prefersReducedMotion()) {
      this.markRevealsInView();
      return;
    }

    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          this.revealObserver?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -12% 0px' });

    this.revealSetupFrame = requestAnimationFrame(() => {
      this.document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        this.revealObserver?.observe(el);
      });
      this.revealSetupFrame = null;
    });
  }

  private markRevealsInView(): void {
    this.document.querySelectorAll('.reveal-on-scroll').forEach(el => {
      el.classList.add('in-view');
    });
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private getAnchorScrollTop(section: HTMLElement): number {
    const [, currentTop] = this.viewportScroller.getScrollPosition();
    const sectionTop = section.getBoundingClientRect().top + currentTop;
    return Math.max(0, Math.round(sectionTop - this.getHeaderOffset()));
  }

  private getHeaderElement(): HTMLElement | null {
    return this.document.querySelector('[data-site-header]') as HTMLElement | null;
  }

  private getHeaderOffset(): number {
    const header = this.getHeaderElement();
    const headerHeight = header && typeof header.getBoundingClientRect === 'function'
      ? header.getBoundingClientRect().height
      : 88;
    return Math.ceil(headerHeight + this.headerClearance);
  }

  private solveCubicBezier(progress: number, x1: number, y1: number, x2: number, y2: number): number {
    if (progress <= 0 || progress >= 1) {
      return progress;
    }

    let lowerBound = 0;
    let upperBound = 1;
    let parameter = progress;

    for (let index = 0; index < 5; index += 1) {
      const slope = this.getBezierSlope(parameter, x1, x2);

      if (Math.abs(slope) < 1e-6) {
        break;
      }

      const currentX = this.getBezierValue(parameter, x1, x2) - progress;
      parameter -= currentX / slope;
    }

    parameter = Math.min(1, Math.max(0, parameter));

    for (let index = 0; index < 8; index += 1) {
      const currentX = this.getBezierValue(parameter, x1, x2);

      if (Math.abs(currentX - progress) < 1e-4) {
        break;
      }

      if (currentX > progress) {
        upperBound = parameter;
      } else {
        lowerBound = parameter;
      }

      parameter = (lowerBound + upperBound) / 2;
    }

    return this.getBezierValue(parameter, y1, y2);
  }

  private getBezierValue(parameter: number, point1: number, point2: number): number {
    const inverse = 1 - parameter;
    return (3 * inverse * inverse * parameter * point1)
      + (3 * inverse * parameter * parameter * point2)
      + (parameter * parameter * parameter);
  }

  private getBezierSlope(parameter: number, point1: number, point2: number): number {
    const inverse = 1 - parameter;
    return (3 * inverse * inverse * point1)
      + (6 * inverse * parameter * (point2 - point1))
      + (3 * parameter * parameter * (1 - point2));
  }
}
