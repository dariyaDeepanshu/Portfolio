"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aMix;
  varying float vMix;
  uniform float uPixelRatio;
  void main() {
    vMix = aMix;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vMix;
  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d);
    vec3 color = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(color, alpha * 0.9);
  }
`;

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * increment;
    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;
    const jitter = 0.85 + Math.random() * 0.3;
    points.push(new THREE.Vector3(x, y, z).multiplyScalar(radius * jitter));
  }
  return points;
}

function buildNearestNeighborEdges(points: THREE.Vector3[], k: number) {
  const edges: number[] = [];
  for (let i = 0; i < points.length; i++) {
    const dists: [number, number][] = [];
    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      dists.push([j, points[i].distanceToSquared(points[j])]);
    }
    dists.sort((a, b) => a[1] - b[1]);
    for (let n = 0; n < k && n < dists.length; n++) {
      edges.push(i, dists[n][0]);
    }
  }
  return edges;
}

function readAccentColors() {
  const styles = getComputedStyle(document.documentElement);
  const a = styles.getPropertyValue("--accent").trim().split(/\s+/).map(Number);
  const b = styles.getPropertyValue("--accent-2").trim().split(/\s+/).map(Number);
  return {
    a: new THREE.Color(a[0] / 255, a[1] / 255, a[2] / 255),
    b: new THREE.Color(b[0] / 255, b[1] / 255, b[2] / 255),
  };
}

/**
 * WebGL particle-sphere hero backdrop. Only mounted client-side (via
 * next/dynamic ssr:false) and only draws anything when WebGL is available
 * and the visitor doesn't prefer reduced motion — otherwise it renders a
 * transparent canvas and the caller's static gradient shows through.
 */
export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5.5;

    const group = new THREE.Group();
    scene.add(group);

    const count = Math.min(
      900,
      Math.max(300, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 2200))
    );
    const points = fibonacciSphere(count, 2.1);

    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const mixes = new Float32Array(count);
    points.forEach((p, i) => {
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
      sizes[i] = 1.5 + Math.random() * 2.5;
      mixes[i] = Math.random();
    });

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    pointsGeometry.setAttribute("aMix", new THREE.BufferAttribute(mixes, 1));

    const { a: colorA, b: colorB } = readAccentColors();
    const pointsMaterial = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uColorA: { value: colorA },
        uColorB: { value: colorB },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const cloud = new THREE.Points(pointsGeometry, pointsMaterial);
    group.add(cloud);

    const edgeIndices = buildNearestNeighborEdges(points, 2);
    const edgePositions = new Float32Array(edgeIndices.length * 3);
    edgeIndices.forEach((idx, i) => {
      const p = points[idx];
      edgePositions[i * 3] = p.x;
      edgePositions[i * 3 + 1] = p.y;
      edgePositions[i * 3 + 2] = p.z;
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: colorA,
      transparent: true,
      opacity: 0.12,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(lines);

    const mouse = { x: 0, y: 0 };
    const targetCamera = { x: 0, y: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    const resize = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      pointsMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    let visible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(canvas);

    let tabVisible = true;
    const onVisibilityChange = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const themeObserver = new MutationObserver(() => {
      const { a, b } = readAccentColors();
      pointsMaterial.uniforms.uColorA.value = a;
      pointsMaterial.uniforms.uColorB.value = b;
      lineMaterial.color = a;
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let raf = 0;
    const clock = new THREE.Clock();
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible || !tabVisible) return;

      const dt = clock.getDelta();
      group.rotation.y += dt * 0.06;
      group.rotation.x += dt * 0.01;

      targetCamera.x += (mouse.x * 0.6 - targetCamera.x) * 0.04;
      targetCamera.y += (-mouse.y * 0.4 - targetCamera.y) * 0.04;
      camera.position.x = targetCamera.x;
      camera.position.y = targetCamera.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
