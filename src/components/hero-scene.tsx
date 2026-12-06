'use client';

import { useEffect, useRef } from 'react';

export function HeroScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stage = container.parentElement;
    if (!stage) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function initialize(container: HTMLDivElement, stage: HTMLElement) {
      if (media.matches) return;
      const THREE = await import('three');
      if (disposed || media.matches) return;

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
      if (!context) {
        container.dataset.scene = 'fallback';
        return;
      }
      const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
      camera.position.z = 6.5;

      const orbital = new THREE.Group();
      const ring = new THREE.TorusGeometry(1.49, 0.013, 8, 128);
      const inner = new THREE.TorusGeometry(1.38, 0.007, 6, 112);
      const gold = new THREE.MeshBasicMaterial({ color: 0xeab282, transparent: true, opacity: 0.79 });
      const lilac = new THREE.MeshBasicMaterial({ color: 0xc3acff, transparent: true, opacity: 0.63 });
      const ringA = new THREE.Mesh(ring, gold);
      ringA.rotation.set(0.78, 0.6, -0.25);
      const ringB = new THREE.Mesh(inner, lilac);
      ringB.rotation.set(-0.85, 0.55, 0.65);
      orbital.add(ringA, ringB);

      const point = new THREE.SphereGeometry(0.039, 12, 10);
      const satellite = new THREE.Mesh(point, gold);
      const second = new THREE.Mesh(point, lilac);
      ringA.add(satellite);
      ringB.add(second);
      scene.add(orbital);
      container.append(renderer.domElement);
      renderer.domElement.setAttribute('aria-hidden', 'true');

      const pointer = { x: 0, y: 0 };
      const onMove = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
        pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
      };
      const onLeave = () => { pointer.x = 0; pointer.y = 0; };
      const resize = new ResizeObserver(() => {
        const { clientWidth: width, clientHeight: height } = container;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      });
      const draw = (time: number) => {
        const angle = time * 0.00065;
        satellite.position.set(1.49 * Math.cos(angle), 1.49 * Math.sin(angle), 0);
        second.position.set(1.38 * Math.cos(-angle + 2), 1.38 * Math.sin(-angle + 2), 0);
        orbital.rotation.x += (pointer.y * 0.46 - orbital.rotation.x) * 0.045;
        orbital.rotation.y += (pointer.x * 0.62 - orbital.rotation.y) * 0.045;
        orbital.rotation.z = Math.sin(time * 0.00035) * 0.11;
        renderer.render(scene, camera);
        if (container.dataset.scene !== 'active' && renderer.info.render.calls > 0) {
          container.dataset.scene = 'active';
        }
      };

      let visible = false;
      const sync = () => renderer.setAnimationLoop(visible && !media.matches ? draw : null);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      const loseContext = (event: Event) => {
        event.preventDefault();
        renderer.setAnimationLoop(null);
        delete container.dataset.scene;
      };
      const restoreContext = () => sync();

      stage.addEventListener('pointermove', onMove, { passive: true });
      stage.addEventListener('pointerleave', onLeave);
      media.addEventListener('change', sync);
      canvas.addEventListener('webglcontextlost', loseContext);
      canvas.addEventListener('webglcontextrestored', restoreContext);
      resize.observe(container);
      observer.observe(container);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        resize.disconnect();
        observer.disconnect();
        stage.removeEventListener('pointermove', onMove);
        stage.removeEventListener('pointerleave', onLeave);
        media.removeEventListener('change', sync);
        canvas.removeEventListener('webglcontextlost', loseContext);
        canvas.removeEventListener('webglcontextrestored', restoreContext);
        ring.dispose();
        inner.dispose();
        point.dispose();
        gold.dispose();
        lilac.dispose();
        renderer.dispose();
        canvas.remove();
        delete container.dataset.scene;
      };
    }

    initialize(container, stage).catch(() => {
      if (!disposed) container.dataset.scene = 'fallback';
    });
    return () => { disposed = true; cleanup?.(); };
  }, []);

  return <div aria-hidden="true" className="scene" ref={host} />;
}
