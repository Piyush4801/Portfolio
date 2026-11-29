import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useBackground } from '../../context/BackgroundContext';

const FLOATING_SYMBOLS = [
  { text: '< />', top: '18%', right: '10%', delay: '0s', duration: '9s' },
  { text: '{ }', top: '34%', right: '38%', delay: '1.4s', duration: '11s' },
  { text: '01', top: '66%', right: '14%', delay: '0.8s', duration: '10s' },
  { text: '$_', top: '76%', right: '34%', delay: '2.2s', duration: '12s' },
  { text: '=>', top: '24%', right: '24%', delay: '1.8s', duration: '8.5s' },
];

export const HomeUniverse = () => {
  const { isDark } = useTheme();
  const { performance } = useBackground();
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const shouldAnimate = performance.shouldAnimate;
  const enableParallax = performance.enableMouseParallax;
  const particleMultiplier = performance.particleMultiplier;
  const dpr = performance.dpr;
  const isMobile = performance.isMobile;
  const supportsWebGL = performance.supportsWebGL;

  useEffect(() => {
    if (!supportsWebGL || webglFailed) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    let disposed = false;
    let frameId = null;
    let renderer = null;
    const disposables = [];
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    const handleMouseMove = (e) => {
      if (!enableParallax) return;
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    if (enableParallax) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    import('three')
      .then((THREE) => {
        if (disposed || !container) return;

        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: performance.tier === 'high',
            powerPreference: 'high-performance',
          });
        } catch {
          setWebglFailed(true);
          return;
        }

        renderer.setPixelRatio(dpr);
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          45,
          container.clientWidth / Math.max(1, container.clientHeight),
          0.1,
          100
        );
        camera.position.set(0, 0, 7.2);

        const rootGroup = new THREE.Group();
        rootGroup.position.set(isMobile ? 0 : 1.75, isMobile ? 0.35 : 0.05, 0);
        scene.add(rootGroup);

        // 1. Fibonacci Particle Sphere (sophisticated technological lattice)
        const sphereCount = Math.round(520 * particleMultiplier);
        const spherePositions = new Float32Array(sphereCount * 3);
        const sphereColors = new Float32Array(sphereCount * 3);
        const radius = isMobile ? 1.45 : 1.85;

        const c1 = new THREE.Color(isDark ? '#8B5CF6' : '#7C3AED');
        const c2 = new THREE.Color(isDark ? '#6366F1' : '#4F46E5');
        const c3 = new THREE.Color(isDark ? '#22D3EE' : '#0284C7');

        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < sphereCount; i++) {
          const y = 1 - (i / Math.max(1, sphereCount - 1)) * 2;
          const r = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = goldenAngle * i;
          spherePositions[i * 3] = Math.cos(theta) * r * radius;
          spherePositions[i * 3 + 1] = y * radius;
          spherePositions[i * 3 + 2] = Math.sin(theta) * r * radius;

          const picked = i % 5 === 0 ? c3 : i % 2 === 0 ? c1 : c2;
          sphereColors[i * 3] = picked.r;
          sphereColors[i * 3 + 1] = picked.g;
          sphereColors[i * 3 + 2] = picked.b;
        }

        const sphereGeo = new THREE.BufferGeometry();
        sphereGeo.setAttribute('position', new THREE.BufferAttribute(spherePositions, 3));
        sphereGeo.setAttribute('color', new THREE.BufferAttribute(sphereColors, 3));

        const sphereMat = new THREE.PointsMaterial({
          size: isMobile ? 0.042 : 0.048,
          vertexColors: true,
          transparent: true,
          opacity: isDark ? 0.85 : 0.48,
          depthWrite: false,
        });
        const spherePoints = new THREE.Points(sphereGeo, sphereMat);
        rootGroup.add(spherePoints);
        disposables.push(sphereGeo, sphereMat);

        // 2. Fine Orbital Rings
        const createOrbitRing = (ringRadius, tiltX, tiltZ, colorHex, opacity) => {
          const segments = 96;
          const pts = [];
          for (let i = 0; i < segments; i++) {
            const a = (i / segments) * Math.PI * 2;
            pts.push(new THREE.Vector3(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius));
          }
          const geo = new THREE.BufferGeometry().setFromPoints(pts);
          const mat = new THREE.LineBasicMaterial({
            color: colorHex,
            transparent: true,
            opacity,
          });
          const ring = new THREE.LineLoop(geo, mat);
          ring.rotation.x = tiltX;
          ring.rotation.z = tiltZ;
          disposables.push(geo, mat);
          return ring;
        };

        const ring1 = createOrbitRing(
          radius * 1.28,
          0.55,
          0.3,
          isDark ? '#8B5CF6' : '#6366F1',
          isDark ? 0.34 : 0.22
        );
        const ring2 = createOrbitRing(
          radius * 1.48,
          -0.42,
          0.72,
          isDark ? '#22D3EE' : '#0284C7',
          isDark ? 0.22 : 0.16
        );
        const ring3 = createOrbitRing(
          radius * 1.66,
          0.85,
          -0.45,
          isDark ? '#6366F1' : '#8B5CF6',
          isDark ? 0.16 : 0.12
        );
        rootGroup.add(ring1, ring2, ring3);

        // 3. Ambient Floating Particles
        const ambientCount = Math.round(140 * particleMultiplier);
        const ambientPos = new Float32Array(ambientCount * 3);
        for (let i = 0; i < ambientCount; i++) {
          ambientPos[i * 3] = (Math.random() - 0.5) * 11;
          ambientPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
          ambientPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
        }
        const ambientGeo = new THREE.BufferGeometry();
        ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPos, 3));
        const ambientMat = new THREE.PointsMaterial({
          size: 0.032,
          color: isDark ? '#A78BFA' : '#6366F1',
          transparent: true,
          opacity: isDark ? 0.42 : 0.25,
          depthWrite: false,
        });
        const ambientPoints = new THREE.Points(ambientGeo, ambientMat);
        scene.add(ambientPoints);
        disposables.push(ambientGeo, ambientMat);

        const handleResize = () => {
          if (!container || !renderer) return;
          const w = container.clientWidth;
          const h = Math.max(1, container.clientHeight);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        let lastTime = performance.now();
        const renderLoop = (now) => {
          if (disposed) return;
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;

          if (shouldAnimate) {
            spherePoints.rotation.y += dt * 0.11;
            spherePoints.rotation.x += dt * 0.03;
            ring1.rotation.y += dt * 0.14;
            ring2.rotation.y -= dt * 0.09;
            ring3.rotation.z += dt * 0.06;
            ambientPoints.rotation.y += dt * 0.025;
          }

          if (enableParallax) {
            mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.05;
            mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.05;
            rootGroup.position.x = (isMobile ? 0 : 1.75) + mouseCurrent.x * 0.25;
            rootGroup.position.y = (isMobile ? 0.35 : 0.05) - mouseCurrent.y * 0.2;
          }

          renderer.render(scene, camera);

          if (shouldAnimate) {
            frameId = requestAnimationFrame(renderLoop);
          }
        };

        renderer.render(scene, camera);
        if (shouldAnimate) {
          frameId = requestAnimationFrame(renderLoop);
        }

        // Cleanup hook stored on ref
        container.__cleanupThree = () => {
          window.removeEventListener('resize', handleResize);
        };
      })
      .catch(() => {
        if (!disposed) setWebglFailed(true);
      });

    return () => {
      disposed = true;
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameId) cancelAnimationFrame(frameId);
      if (container?.__cleanupThree) {
        container.__cleanupThree();
        delete container.__cleanupThree;
      }
      disposables.forEach((d) => d.dispose?.());
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
    };
  }, [
    supportsWebGL,
    webglFailed,
    shouldAnimate,
    enableParallax,
    particleMultiplier,
    dpr,
    isMobile,
    isDark,
    performance.tier,
  ]);

  return (
    <div className="absolute inset-0">
      {/* Aurora Ambient Lighting positioned behind right-hand workspace */}
      <div
        className={`absolute -top-24 right-[4%] w-[540px] h-[480px] rounded-full blur-[135px] transition-opacity duration-700 ${
          isDark ? 'bg-accent-purple/20' : 'bg-purple-400/20'
        }`}
      />
      <div
        className={`absolute top-1/3 right-[14%] w-[420px] h-[380px] rounded-full blur-[140px] transition-opacity duration-700 ${
          isDark ? 'bg-sky-500/15' : 'bg-sky-300/20'
        }`}
      />

      {/* Keep left-hand headline area calm & dark */}
      <div
        className={`absolute inset-y-0 left-0 w-full lg:w-1/2 ${
          isDark
            ? 'bg-gradient-to-r from-[#09090B]/90 via-[#09090B]/55 to-transparent'
            : 'bg-gradient-to-r from-[#FAFAFB]/90 via-[#FAFAFB]/55 to-transparent'
        }`}
      />

      {/* WebGL Three.js Canvas or Graceful Static Fallback */}
      {supportsWebGL && !webglFailed ? (
        <div ref={containerRef} className="absolute inset-0" />
      ) : (
        <svg
          viewBox="0 0 1200 800"
          className="absolute inset-0 w-full h-full opacity-55"
          fill="none"
        >
          <g transform="translate(860 390)">
            <circle
              r="180"
              stroke={isDark ? '#8B5CF6' : '#6366F1'}
              strokeOpacity="0.35"
              strokeDasharray="4 6"
            />
            <ellipse
              rx="250"
              ry="85"
              transform="rotate(-22)"
              stroke={isDark ? '#22D3EE' : '#0284C7'}
              strokeOpacity="0.28"
            />
            <ellipse
              rx="280"
              ry="105"
              transform="rotate(28)"
              stroke={isDark ? '#6366F1' : '#8B5CF6'}
              strokeOpacity="0.22"
            />
          </g>
        </svg>
      )}

      {/* Subtle Floating Programming Symbols behind right workspace */}
      {!isMobile &&
        FLOATING_SYMBOLS.map((sym) => (
          <span
            key={sym.text}
            style={{
              top: sym.top,
              right: sym.right,
              animation: shouldAnimate
                ? `floatSlow ${sym.duration} ease-in-out ${sym.delay} infinite alternate`
                : 'none',
            }}
            className={`hidden md:inline-block absolute font-mono text-xs select-none ${
              isDark ? 'text-accent-purple/30' : 'text-indigo-500/30'
            }`}
          >
            {sym.text}
          </span>
        ))}
    </div>
  );
};
