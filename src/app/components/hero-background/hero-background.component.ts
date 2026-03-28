import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-hero-background',
  standalone: true,
  template: `<canvas #canvas class="absolute inset-0 w-full h-full pointer-events-none opacity-60"></canvas>`,
  styles: [`
    :host {
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }
  `]
})
export class HeroBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private particles!: THREE.Points;
  private animationFrameId: number | null = null;
  private isBrowser: boolean;

  private mouseX = 0;
  private mouseY = 0;
  private targetX = 0;
  private targetY = 0;

  private windowHalfX = 0;
  private windowHalfY = 0;

  private mouseMoveListener: (event: MouseEvent) => void;
  private resizeListener: () => void;

  private ngZone = inject(NgZone);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    this.mouseMoveListener = this.onDocumentMouseMove.bind(this);
    this.resizeListener = this.onWindowResize.bind(this);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    this.initThreeJs();
    this.animate();

    window.addEventListener('resize', this.resizeListener);
    document.addEventListener('mousemove', this.mouseMoveListener, { passive: true });
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }

    window.removeEventListener('resize', this.resizeListener);
    document.removeEventListener('mousemove', this.mouseMoveListener);

    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.particles) {
      this.particles.geometry.dispose();
      (this.particles.material as THREE.Material).dispose();
    }
  }

  private initThreeJs(): void {
    const canvas = this.canvasRef.nativeElement;
    const container = canvas.parentElement;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    this.windowHalfX = width / 2;
    this.windowHalfY = height / 2;

    this.scene = new THREE.Scene();
    // Soft fog to fade particles in the distance
    this.scene.fog = new THREE.FogExp2(0x050505, 0.001);

    this.camera = new THREE.PerspectiveCamera(75, width / height, 1, 2000);
    this.camera.position.z = 1000;

    // Create particles
    const geometry = new THREE.BufferGeometry();
    const particleCount = 400; // Subtle amount
    
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() * 2 - 1) * 2000;
      positions[i * 3 + 1] = (Math.random() * 2 - 1) * 2000;
      positions[i * 3 + 2] = (Math.random() * 2 - 1) * 2000;
      
      sizes[i] = Math.random() * 2 + 0.5;
      opacities[i] = Math.random() * 0.5 + 0.1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

    // Custom shader material for soft, glowing particles
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0xd4af37) }, // Gold
      },
      vertexShader: `
        attribute float size;
        attribute float opacity;
        varying float vOpacity;
        void main() {
          vOpacity = opacity;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying float vOpacity;
        void main() {
          // Circular particle with soft edge
          vec2 xy = gl_PointCoord.xy - vec2(0.5);
          float ll = length(xy);
          if (ll > 0.5) discard;
          
          // Soft glow effect
          float alpha = (0.5 - ll) * 2.0 * vOpacity;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);

    this.renderer = new THREE.WebGLRenderer({ 
      canvas, 
      alpha: true, 
      antialias: true,
      powerPreference: 'low-power' // Keep performance impact low
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance
    this.renderer.setSize(width, height);
  }

  private onWindowResize(): void {
    if (!this.camera || !this.renderer) return;
    
    const canvas = this.canvasRef.nativeElement;
    const container = canvas.parentElement;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    this.windowHalfX = width / 2;
    this.windowHalfY = height / 2;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  private onDocumentMouseMove(event: MouseEvent): void {
    this.mouseX = event.clientX - this.windowHalfX;
    this.mouseY = event.clientY - this.windowHalfY;
  }

  private animate(): void {
    this.ngZone.runOutsideAngular(() => {
      const renderLoop = () => {
        this.renderScene();
        this.animationFrameId = requestAnimationFrame(renderLoop);
      };
      renderLoop();
    });
  }

  private renderScene(): void {
    if (!this.scene || !this.camera || !this.renderer) return;

    // Smooth mouse follow
    this.targetX = this.mouseX * 0.05;
    this.targetY = this.mouseY * 0.05;

    this.camera.position.x += (this.targetX - this.camera.position.x) * 0.02;
    this.camera.position.y += (-this.targetY - this.camera.position.y) * 0.02;
    this.camera.lookAt(this.scene.position);

    // Slow rotation of the particle system
    const time = Date.now() * 0.00005;
    this.particles.rotation.y = time * 0.5;
    this.particles.rotation.x = time * 0.2;

    this.renderer.render(this.scene, this.camera);
  }
}
