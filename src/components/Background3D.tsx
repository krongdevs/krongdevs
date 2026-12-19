"use client";

import * as React from "react";
import * as THREE from "three";

/**
 * Creates a soft radial glow sprite texture on an offscreen 2D canvas
 * so WebGL Points render as smooth luminous orbs rather than harsh squares.
 */
function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.28, "rgba(255, 255, 255, 0.7)");
  gradient.addColorStop(0.65, "rgba(255, 255, 255, 0.16)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function Background3D() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.style.display = "none";
      return;
    }

    const getSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    });

    const { width: initW, height: initH } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b14, 0.036);

    const camera = new THREE.PerspectiveCamera(52, initW / initH, 0.1, 100);
    camera.position.set(0, 0.6, 10);

    const disposables: Array<{ dispose: () => void }> = [];
    const spriteTexture = createGlowSpriteTexture();
    if (spriteTexture) disposables.push(spriteTexture);

    // -------------------------------------------------------------------------
    // 1. Floating 3D Architectural Polyhedron Core (KrongDevs geometric centerpiece)
    // -------------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    const isNarrow = initW < 768;
    coreGroup.position.set(isNarrow ? 0 : 4.2, isNarrow ? 2.2 : 1.0, -4.5);
    scene.add(coreGroup);

    const outerGeo = new THREE.IcosahedronGeometry(2.4, 1);
    const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.15,
    });
    const outerMesh = new THREE.LineSegments(outerWireGeo, outerMat);
    coreGroup.add(outerMesh);
    disposables.push(outerGeo, outerWireGeo, outerMat);

    const innerGeo = new THREE.OctahedronGeometry(1.35, 0);
    const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.34,
    });
    const innerMesh = new THREE.LineSegments(innerEdgesGeo, innerMat);
    coreGroup.add(innerMesh);
    disposables.push(innerGeo, innerEdgesGeo, innerMat);

    const ringGeo = new THREE.TorusGeometry(3.15, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 6;
    coreGroup.add(ringMesh);
    disposables.push(ringGeo, ringMat);

    const satGeo = new THREE.OctahedronGeometry(0.09, 0);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.85,
    });
    disposables.push(satGeo, satMat);
    const satellites: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number }> = [];
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(satGeo, satMat);
      coreGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 2.85 + (i % 2) * 0.45,
        speed: 0.32 + i * 0.09,
        phase: (i * Math.PI) / 2,
      });
    }

    // -------------------------------------------------------------------------
    // 2. Undulating 3D Perspective Infrastructure Wave Mesh
    // -------------------------------------------------------------------------
    const waveCols = 42;
    const waveRows = 30;
    const waveGeo = new THREE.PlaneGeometry(44, 34, waveCols, waveRows);
    waveGeo.rotateX(-Math.PI / 2.3);
    const wavePosAttr = waveGeo.attributes.position as THREE.BufferAttribute;
    const waveBaseY = new Float32Array(wavePosAttr.count);
    for (let i = 0; i < wavePosAttr.count; i++) {
      waveBaseY[i] = wavePosAttr.getY(i);
    }

    const waveWireMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveWireMat);
    waveMesh.position.set(0, -4.4, -10.5);
    scene.add(waveMesh);

    const wavePointsMat = new THREE.PointsMaterial({
      color: 0xf59e0b,
      size: 0.09,
      map: spriteTexture ?? undefined,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const wavePoints = new THREE.Points(waveGeo, wavePointsMat);
    wavePoints.position.copy(waveMesh.position);
    scene.add(wavePoints);
    disposables.push(waveGeo, waveWireMat, wavePointsMat);

    // -------------------------------------------------------------------------
    // 3. 3D Depth Particle Starfield (Gold & Slate Constellation)
    // -------------------------------------------------------------------------
    const starCount = 380;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const goldColor = new THREE.Color(0xfbbf24);
    const slateColor = new THREE.Color(0x94a3b8);
    const skyColor = new THREE.Color(0x38bdf8);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 42;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      starPositions[i * 3 + 2] = -Math.random() * 28 + 2;

      const roll = Math.random();
      const c = roll < 0.35 ? goldColor : roll < 0.5 ? skyColor : slateColor;
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.14,
      map: spriteTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);
    disposables.push(starGeo, starMat);

    // -------------------------------------------------------------------------
    // 4. Pointer Parallax, Scroll Depth & Lifecycle Loop
    // -------------------------------------------------------------------------
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };

    const handleResize = () => {
      const { width, height } = getSize();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      const mobile = width < 768;
      coreGroup.position.x = mobile ? 0 : 4.2;
      coreGroup.position.y = mobile ? 2.2 : 1.0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let isVisible = !document.hidden;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      elapsed += dt;

      // Damped mouse & scroll interpolation
      const damp = 1 - Math.exp(-dt * 4);
      currentPointer.x += (targetPointer.x - currentPointer.x) * damp;
      currentPointer.y += (targetPointer.y - currentPointer.y) * damp;
      currentScroll += (targetScroll - currentScroll) * damp;

      const scrollFactor = Math.min(currentScroll / 2200, 1);

      camera.position.x = currentPointer.x * 0.75;
      camera.position.y = 0.6 + currentPointer.y * 0.45 - scrollFactor * 1.4;
      camera.position.z = 10 - scrollFactor * 2.2;
      camera.lookAt(0, -0.3 - scrollFactor * 0.9, -4);

      // Core polyhedron rotation
      coreGroup.rotation.y = elapsed * 0.14 + currentPointer.x * 0.25;
      coreGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + currentPointer.y * 0.12;
      innerMesh.rotation.y = -elapsed * 0.28;
      innerMesh.rotation.z = elapsed * 0.18;
      ringMesh.rotation.z = elapsed * 0.2;

      for (const sat of satellites) {
        const angle = elapsed * sat.speed + sat.phase;
        sat.mesh.position.set(
          Math.cos(angle) * sat.radius,
          Math.sin(angle * 1.3) * 0.7,
          Math.sin(angle) * sat.radius
        );
      }

      // Gentle 3D terrain wave displacement
      for (let i = 0; i < wavePosAttr.count; i++) {
        const x = wavePosAttr.getX(i);
        const z = wavePosAttr.getZ(i);
        const wave =
          Math.sin(x * 0.26 + elapsed * 0.75) * 0.38 +
          Math.cos(z * 0.3 + elapsed * 0.55) * 0.32;
        wavePosAttr.setY(i, waveBaseY[i] + wave);
      }
      wavePosAttr.needsUpdate = true;

      // Subtle starfield drift
      starField.rotation.y = elapsed * 0.018;
      starField.rotation.x = elapsed * 0.008;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (isVisible) {
        renderFrame(dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        lastTime = performance.now();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full block opacity-90"
      />
      {/* Subtle readability gradient scrim so foreground text stays razor-sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_20%,transparent_20%,rgba(7,11,20,0.58)_85%,#070B14_100%)]" />
    </div>
  );
}
