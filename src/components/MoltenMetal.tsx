'use client';

import React, { useEffect, useRef, useState } from 'react';

interface MoltenMetalProps {
  colorMode?: 'chrome' | 'titanium' | 'ember' | 'aurora';
  speed?: number;
  distortion?: number;
  grainIntensity?: number;
  mouseInteraction?: boolean;
  mouseStrength?: number;
  className?: string;
}

export default function MoltenMetal({
  colorMode = 'chrome',
  speed = 0.6,
  distortion = 1.0,
  grainIntensity = 0.04,
  mouseInteraction = true,
  mouseStrength = 0.7,
  className = '',
}: MoltenMetalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setHasWebGL(false);
      return;
    }

    // Vertex Shader Source
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = (a_position + 1.0) * 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader Source
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_time;
      uniform float u_speed;
      uniform float u_distortion;
      uniform float u_grain;
      uniform float u_mouseStrength;
      uniform int u_colorMode;

      // 2D Hash function
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      // 2D Value Noise
      float noise(in vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // Fractional Brownian Motion (fBm) with domain warping
      float fbm(in vec2 p) {
        float v = 0.0;
        float a = 0.5;
        vec2 shift = vec2(100.0);
        mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
        for (int i = 0; i < 5; ++i) {
          v += a * noise(p);
          p = rot * p * 2.0 + shift;
          a *= 0.5;
        }
        return v;
      }

      // Surface height map for molten liquid metal
      float heightMap(vec2 uv, float t) {
        vec2 mouseOffset = (u_mouse - 0.5) * u_mouseStrength;
        float dToMouse = length(uv - u_mouse);
        float mouseWave = sin(dToMouse * 16.0 - t * 3.0) * exp(-dToMouse * 3.5) * u_mouseStrength * 0.18;

        vec2 q = vec2(
          fbm(uv * 1.8 + vec2(0.0, t * 0.08) + mouseOffset * 0.2),
          fbm(uv * 1.8 + vec2(5.2, 1.3 - t * 0.06) + mouseOffset * 0.2)
        );

        vec2 r = vec2(
          fbm(uv * 2.5 + 3.2 * q + vec2(1.7, 9.2) + vec2(t * 0.12, t * 0.04)),
          fbm(uv * 2.5 + 3.2 * q + vec2(8.3, 2.8) - vec2(t * 0.07, t * 0.09))
        );

        float f = fbm(uv * 1.5 + 4.0 * r * u_distortion);
        return f + mouseWave;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float aspect = u_resolution.x / u_resolution.y;
        vec2 uvAspect = vec2(uv.x * aspect, uv.y);

        float t = u_time * u_speed;

        // Compute height and surface normals via finite differences
        float eps = 0.0035;
        float h = heightMap(uvAspect, t);
        float hx = heightMap(uvAspect + vec2(eps, 0.0), t);
        float hy = heightMap(uvAspect + vec2(0.0, eps), t);

        vec3 normal = normalize(vec3(-(hx - h) / eps * 2.2, -(hy - h) / eps * 2.2, 1.0));

        // Dynamic Light positions
        vec3 lightPos1 = vec3(u_mouse.x * aspect, u_mouse.y, 0.85); // Dynamic mouse light
        vec3 lightPos2 = vec3(sin(t * 0.4) * 0.5 * aspect + 0.5 * aspect, cos(t * 0.3) * 0.5 + 0.5, 1.1); // Ambient orbiting key light
        vec3 lightPos3 = vec3(0.5 * aspect, 1.2, 0.7); // Top rim light

        vec3 fragPos = vec3(uvAspect, h * 0.3);
        vec3 viewDir = normalize(vec3(0.5 * aspect, 0.5, 1.5) - fragPos);

        // Light 1 (Cursor interactive light)
        vec3 lDir1 = normalize(lightPos1 - fragPos);
        float diff1 = max(dot(normal, lDir1), 0.0);
        vec3 halfDir1 = normalize(lDir1 + viewDir);
        float spec1 = pow(max(dot(normal, halfDir1), 0.0), 36.0);

        // Light 2 (Orbiting metallic sheen)
        vec3 lDir2 = normalize(lightPos2 - fragPos);
        float diff2 = max(dot(normal, lDir2), 0.0);
        vec3 halfDir2 = normalize(lDir2 + viewDir);
        float spec2 = pow(max(dot(normal, halfDir2), 0.0), 64.0);

        // Light 3 (Soft top glow)
        vec3 lDir3 = normalize(lightPos3 - fragPos);
        float diff3 = max(dot(normal, lDir3), 0.0);
        float spec3 = pow(max(dot(normal, normalize(lDir3 + viewDir)), 0.0), 20.0);

        // Fresnel reflection
        float fresnel = pow(1.0 - max(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0), 3.2);

        // Caustics & Flow lines
        float caustics = pow(h, 4.0) * 1.8 + pow(max(0.0, normal.x * normal.y), 2.0) * 2.5;

        // Color grading per mode
        vec3 baseColor;
        vec3 midColor;
        vec3 highColor;
        vec3 sheenColor;

        if (u_colorMode == 1) {
          // Titanium / Gunmetal (Ultra-modern dark metallic)
          baseColor = vec3(0.02, 0.025, 0.035);
          midColor = vec3(0.18, 0.22, 0.28);
          highColor = vec3(0.65, 0.72, 0.85);
          sheenColor = vec3(0.35, 0.55, 0.8);
        } else if (u_colorMode == 2) {
          // Ember / Molten Gold
          baseColor = vec3(0.04, 0.015, 0.01);
          midColor = vec3(0.35, 0.12, 0.03);
          highColor = vec3(0.95, 0.65, 0.2);
          sheenColor = vec3(1.0, 0.35, 0.1);
        } else if (u_colorMode == 3) {
          // Aurora Chrome (Subtle emerald-cyan sheen)
          baseColor = vec3(0.015, 0.03, 0.035);
          midColor = vec3(0.12, 0.28, 0.28);
          highColor = vec3(0.4, 0.85, 0.8);
          sheenColor = vec3(0.2, 0.9, 0.6);
        } else {
          // Classic Chrome / Liquid Mercury (Default)
          baseColor = vec3(0.03, 0.035, 0.045);
          midColor = vec3(0.16, 0.19, 0.24);
          highColor = vec3(0.75, 0.82, 0.92);
          sheenColor = vec3(0.45, 0.55, 0.7);
        }

        // Composite the metallic shading
        vec3 col = baseColor;
        col = mix(col, midColor, h * 1.2);
        col += sheenColor * (diff1 * 0.45 + diff2 * 0.35 + diff3 * 0.2);
        col += highColor * (spec1 * 0.9 + spec2 * 1.2 + spec3 * 0.5);
        col += highColor * fresnel * 0.8;
        col += caustics * sheenColor * 0.4;

        // White-hot specular glint peaks
        float hotSpot = pow(spec1, 4.0) + pow(spec2, 4.0);
        col += vec3(1.0, 1.0, 1.0) * hotSpot * 0.9;

        // Film grain overlay
        float grain = (hash(uv * 1000.0 + fract(u_time * 17.0)) - 0.5) * u_grain;
        col += grain;

        // Subtle dark vignette to focus center
        float vignette = 1.0 - smoothstep(0.4, 1.3, length(uv - 0.5));
        col *= (0.65 + 0.35 * vignette);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    // Compile helper
    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        console.error('Shader compile error:', glCtx.getShaderInfoLog(shader));
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setHasWebGL(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setHasWebGL(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      setHasWebGL(false);
      return;
    }

    gl.useProgram(program);

    // Fullscreen quad buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uSpeed = gl.getUniformLocation(program, 'u_speed');
    const uDistortion = gl.getUniformLocation(program, 'u_distortion');
    const uGrain = gl.getUniformLocation(program, 'u_grain');
    const uMouseStrength = gl.getUniformLocation(program, 'u_mouseStrength');
    const uColorMode = gl.getUniformLocation(program, 'u_colorMode');

    let colorModeVal = 0;
    if (colorMode === 'titanium') colorModeVal = 1;
    else if (colorMode === 'ember') colorModeVal = 2;
    else if (colorMode === 'aurora') colorModeVal = 3;

    gl.uniform1i(uColorMode, colorModeVal);
    gl.uniform1f(uSpeed, prefersReducedMotion ? 0.05 : speed);
    gl.uniform1f(uDistortion, distortion);
    gl.uniform1f(uGrain, grainIntensity);
    gl.uniform1f(uMouseStrength, mouseInteraction ? mouseStrength : 0.0);

    // Mouse state with smooth lerping
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let currentMouseX = 0.5;
    let currentMouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseInteraction) return;
      targetMouseX = e.clientX / window.innerWidth;
      targetMouseY = 1.0 - e.clientY / window.innerHeight; // Invert for WebGL coordinates
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle touch
    const handleTouchMove = (e: TouchEvent) => {
      if (!mouseInteraction || !e.touches[0]) return;
      targetMouseX = e.touches[0].clientX / window.innerWidth;
      targetMouseY = 1.0 - e.touches[0].clientY / window.innerHeight;
    };

    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Resize handling with DPR clamp (max 2 for high performance)
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    // Animation Loop
    let animationFrameId: number;
    let startTime = performance.now();
    let isVisible = true;

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const render = (time: number) => {
      if (isVisible) {
        // Smooth cursor lerp
        currentMouseX += (targetMouseX - currentMouseX) * 0.08;
        currentMouseY += (targetMouseY - currentMouseY) * 0.08;

        const elapsedTime = (time - startTime) * 0.001;

        gl.uniform1f(uTime, prefersReducedMotion ? 0.0 : elapsedTime);
        gl.uniform2f(uMouse, currentMouseX, currentMouseY);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);

      if (positionBuffer) gl.deleteBuffer(positionBuffer);
      if (program) gl.deleteProgram(program);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, [colorMode, speed, distortion, grainIntensity, mouseInteraction, mouseStrength]);

  if (!hasWebGL) {
    // Elegant fallback for systems without WebGL
    return (
      <div 
        className={`fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#1e293b_0%,_#0f172a_50%,_#020617_100%)] ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none transition-opacity duration-700 ${className}`}
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
