import React, {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {buildAnatomicalMolarGroup} from '../utils/anatomicalMolar3D';

const FALLBACK_VIDEO_SRC = '/assets/videos/tooth-rotation.mp4';
const AUTO_YAW_SPEED = 0.42; // radians/sec (~14.96s per continuous 360° revolution)
const DEFAULT_PITCH = 0.10;
const MAX_PITCH = 0.56;

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const AnatomicalTooth3D: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const mount = mountRef.current;
    if (!stage || !mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let disposed = false;

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x050505, 1);

      const canvas = renderer.domElement;
      canvas.className = 'tooth-3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      mount.innerHTML = '';
      mount.appendChild(canvas);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x050505);

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.85;
      roomEnv.dispose();
      pmremGenerator.dispose();

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);

      // Balanced studio rig (cool hemisphere + warm key + crisp icy-cyan rim + subtle core fill)
      const hemiLight = new THREE.HemisphereLight(0x9be2ff, 0x1a090c, 0.80);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.05);
      keyLight.position.set(3.4, 4.6, 4.4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x4bd8ff, 1.85);
      rimLight.position.set(-4.0, 2.2, -3.5);
      scene.add(rimLight);

      const frontFill = new THREE.DirectionalLight(0xbbeeff, 0.65);
      frontFill.position.set(-1.8, -1.6, 3.8);
      scene.add(frontFill);

      const vascularFill = new THREE.PointLight(0xff6b45, 0.55, 6.5);
      vascularFill.position.set(0.3, 0.25, 2.1);
      scene.add(vascularFill);

      const molar = buildAnatomicalMolarGroup(renderer, isSoftwareGl);
      scene.add(molar.rootGroup);

      // Pre-warm shaders once on GPU
      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const updateSize = () => {
        if (!renderer || disposed) return;
        const rect = stage.getBoundingClientRect();
        const width = Math.max(Math.round(rect.width), 200);
        const height = Math.max(Math.round(rect.height), 220);
        const aspect = width / height;

        camera.aspect = aspect;
        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const halfTanV = Math.tan(fovRad * 0.5);
        const halfTanH = halfTanV * aspect;
        const r = molar.boundingSphereRadius;
        const distV = r / halfTanV;
        const distH = r / Math.max(halfTanH, 0.25);
        // Comfortably frame complete crown + roots at every rotation & pitch angle
        const camDist = Math.max(distV, distH) * 1.02;
        camera.position.set(0, 0, camDist);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);
      };

      updateSize();
      if ('ResizeObserver' in window) {
        resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(stage);
      }
      window.addEventListener('resize', updateSize);

      // Continuous rotation + smooth drag state
      let isDragging = false;
      let activePointerId: number | null = null;
      let lastPointerX = 0;
      let lastPointerY = 0;
      let currentYaw = 0.42;
      let targetYaw = 0.42;
      let currentPitch = DEFAULT_PITCH;
      let targetPitch = DEFAULT_PITCH;
      let spinBlend = 1.0;
      let idleAfterRelease = 0;
      let isVisible = true;
      let isDocumentVisible = document.visibilityState === 'visible';
      let lastTimeMs = performance.now();

      molar.rootGroup.rotation.set(currentPitch, currentYaw, 0, 'YXZ');

      const onPointerDown = (e: PointerEvent) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        isDragging = true;
        activePointerId = e.pointerId;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        spinBlend = 0;
        idleAfterRelease = 0;
        stage.classList.add('is-dragging');
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        if (activePointerId !== null && e.pointerId !== activePointerId) return;
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;

        targetYaw += dx * 0.0115;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0085, -MAX_PITCH, MAX_PITCH);
      };

      const endDrag = (e: PointerEvent) => {
        if (!isDragging) return;
        if (activePointerId !== null && e.pointerId !== activePointerId) return;
        isDragging = false;
        activePointerId = null;
        idleAfterRelease = 0;
        stage.classList.remove('is-dragging');
        try {
          if (stage.hasPointerCapture(e.pointerId)) {
            stage.releasePointerCapture(e.pointerId);
          }
        } catch {
          // ignore
        }
      };

      stage.addEventListener('pointerdown', onPointerDown);
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);

      const afterDraw = (cb: () => void) => {
        if (!renderer || disposed) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) {
              if (sync) gl.deleteSync(sync);
              return;
            }
            const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
        } else {
          frameId = window.setTimeout(cb, 80);
        }
      };

      const shouldRun = () => !disposed && isVisible && isDocumentVisible;

      const scheduleNext = () => {
        if (!shouldRun()) {
          frameId = 0;
          return;
        }
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const tick = () => {
        if (!renderer || !shouldRun()) {
          frameId = 0;
          return;
        }
        const nowMs = performance.now();
        const dt = Math.min((nowMs - lastTimeMs) * 0.001, 0.05);
        lastTimeMs = nowMs;

        if (!isDragging) {
          spinBlend = THREE.MathUtils.damp(spinBlend, 1.0, 3.0, dt);
          targetYaw += AUTO_YAW_SPEED * spinBlend * dt;
          idleAfterRelease += dt;
          if (idleAfterRelease > 1.6) {
            targetPitch = THREE.MathUtils.damp(targetPitch, DEFAULT_PITCH, 1.1, dt);
          }
        }

        currentYaw = THREE.MathUtils.damp(currentYaw, targetYaw, 12, dt);
        currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 12, dt);
        molar.rootGroup.rotation.set(currentPitch, currentYaw, 0, 'YXZ');

        renderer.render(scene, camera);
        scheduleNext();
      };

      const startLoop = () => {
        if (frameId || !shouldRun()) return;
        lastTimeMs = performance.now();
        tick();
      };

      const stopLoop = () => {
        if (frameId) {
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
          frameId = 0;
        }
      };

      const onVisibilityChange = () => {
        isDocumentVisible = document.visibilityState === 'visible';
        if (shouldRun()) startLoop();
        else stopLoop();
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      if ('IntersectionObserver' in window) {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isVisible = entry.isIntersecting;
              if (shouldRun()) startLoop();
              else stopLoop();
            });
          },
          {threshold: 0.05},
        );
        intersectionObserver.observe(stage);
      }

      startLoop();

      return () => {
        disposed = true;
        stopLoop();
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        window.removeEventListener('resize', updateSize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        stage.removeEventListener('pointerdown', onPointerDown);
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerup', endDrag);
        stage.removeEventListener('pointercancel', endDrag);
        molar.dispose();
        envRT.dispose();
        renderer?.dispose();
        mount.innerHTML = '';
      };
    } catch {
      renderer?.dispose();
      setWebglFailed(true);
    }
  }, []);

  return (
    <div className="smile-3d-stage">
      <div
        ref={stageRef}
        className="tooth-showcase-stage"
        aria-label="Interactive 360-degree anatomical human molar tooth 3D visualization"
      >
        {webglFailed ? (
          <video
            className="tooth-showcase-video"
            src={FALLBACK_VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload noplaybackrate noremoteplayback"
          />
        ) : (
          <div ref={mountRef} className="tooth-3d-canvas-host" />
        )}
      </div>
    </div>
  );
};
