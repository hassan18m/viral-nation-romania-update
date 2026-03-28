import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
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
  private fb = inject(FormBuilder);
  private revealObserver: IntersectionObserver | null = null;
  private revealTimerId: ReturnType<typeof setTimeout> | null = null;
  private anchorClickListener: ((event: MouseEvent) => void) | null = null;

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
    this.setupAnchorNavigation();

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        document.querySelectorAll('.reveal-on-scroll').forEach(el => {
          el.classList.add('in-view');
        });
        return;
      }

      this.revealTimerId = setTimeout(() => {
        this.revealObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              this.revealObserver?.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.reveal-on-scroll').forEach(el => {
          this.revealObserver?.observe(el);
        });
      }, 100);
    }
  }

  ngOnDestroy(): void {
    this.teardownAnchorNavigation();

    if (this.revealTimerId !== null) {
      clearTimeout(this.revealTimerId);
      this.revealTimerId = null;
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
    if (typeof document === 'undefined') {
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

      const id = href.slice(1);
      const section = document.getElementById(id);
      if (!section) {
        return;
      }

      event.preventDefault();
      this.scrollToSection(section);
    };

    document.addEventListener('click', this.anchorClickListener);
  }

  private teardownAnchorNavigation(): void {
    if (!this.anchorClickListener || typeof document === 'undefined') {
      return;
    }

    document.removeEventListener('click', this.anchorClickListener);
    this.anchorClickListener = null;
  }

  private scrollToSection(section: HTMLElement): void {
    if (typeof window === 'undefined') {
      return;
    }

    const header = document.querySelector('[data-site-header]') as HTMLElement | null;
    const headerOffset = header ? header.offsetHeight + 12 : 92;
    const top = section.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }
}
