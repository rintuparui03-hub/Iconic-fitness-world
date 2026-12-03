import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _targetVec = new THREE.Vector3();

function createKnurlingBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    const step = 8;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        ctx.fillStyle = (x + y) % (step * 2) === 0 ? '#c8c8c8' : '#3a3a3a';
        ctx.beginPath();
        ctx.moveTo(x + step * 0.5, y);
        ctx.lineTo(x + step, y + step * 0.5);
        ctx.lineTo(x + step * 0.5, y + step);
        ctx.lineTo(x, y + step * 0.5);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 4);
  return tex;
}

function createOctagonPlateGeometry(
  outerRadius: number,
  thickness: number,
  bevelSize: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.24, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize,
    bevelThickness: bevelSize,
  });
  geo.center();
  return geo;
}

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090b);
    scene.fog = new THREE.FogExp2(0x09090b, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point + Crimson Rim Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xd4d4d8, 0x18181b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4ed, 2.2);
    keyLight.position.set(5.5, 6.5, 6.0);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      const d = 5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const crimsonRimLight = new THREE.PointLight(0xef233c, 16, 18, 1.7);
    crimsonRimLight.position.set(-4.2, -1.8, 3.8);
    scene.add(crimsonRimLight);

    const crimsonBackLight = new THREE.PointLight(0xff2a3b, 12, 16, 1.8);
    crimsonBackLight.position.set(4.5, 2.4, -3.5);
    scene.add(crimsonBackLight);

    // Materials with distinct roughness/metalness contrast
    const knurlTex = createKnurlingBumpTexture();
    const chromeSteelMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.94,
      roughness: 0.22,
    });
    const knurledSteelMat = new THREE.MeshStandardMaterial({
      color: 0xb0b0b8,
      metalness: 0.9,
      roughness: 0.36,
      bumpMap: knurlTex,
      bumpScale: 0.035,
    });
    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a20,
      metalness: 0.42,
      roughness: 0.74,
    });
    const crimsonAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0xef233c,
      metalness: 0.82,
      roughness: 0.26,
      emissive: 0x3f040b,
      emissiveIntensity: 0.55,
    });

    // Composite 11-Part Dumbbell Group
    const dumbbellGroup = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [
      knurlTex,
      chromeSteelMat,
      knurledSteelMat,
      castIronMat,
      crimsonAnodizedMat,
      envTarget,
    ];

    // 1. Center knurled handle shaft
    const shaftGeo = new THREE.CylinderGeometry(0.19, 0.19, 2.2, 32);
    shaftGeo.rotateZ(Math.PI / 2);
    const shaftMesh = new THREE.Mesh(shaftGeo, knurledSteelMat);
    shaftMesh.castShadow = true;
    shaftMesh.receiveShadow = true;
    dumbbellGroup.add(shaftMesh);
    disposables.push(shaftGeo);

    // 2. Inner grip stops / flared collars
    const stopGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.16, 32);
    stopGeo.rotateZ(Math.PI / 2);
    disposables.push(stopGeo);

    const innerPlateGeo = createOctagonPlateGeometry(1.08, 0.34, 0.06);
    innerPlateGeo.rotateY(Math.PI / 2);
    disposables.push(innerPlateGeo);

    const outerPlateGeo = createOctagonPlateGeometry(0.94, 0.28, 0.055);
    outerPlateGeo.rotateY(Math.PI / 2);
    disposables.push(outerPlateGeo);

    const accentRingGeo = new THREE.TorusGeometry(0.76, 0.042, 16, 48);
    accentRingGeo.rotateY(Math.PI / 2);
    disposables.push(accentRingGeo);

    const capBoltGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 6);
    capBoltGeo.rotateZ(Math.PI / 2);
    disposables.push(capBoltGeo);

    const sleevesGeo = new THREE.CylinderGeometry(0.21, 0.21, 1.15, 24);
    sleevesGeo.rotateZ(Math.PI / 2);
    disposables.push(sleevesGeo);

    [-1, 1].forEach((side) => {
      const collar = new THREE.Mesh(stopGeo, chromeSteelMat);
      collar.position.x = side * 1.14;
      collar.rotation.z = side === 1 ? 0 : Math.PI;
      dumbbellGroup.add(collar);

      const sleeve = new THREE.Mesh(sleevesGeo, chromeSteelMat);
      sleeve.position.x = side * 1.65;
      dumbbellGroup.add(sleeve);

      const innerPlate = new THREE.Mesh(innerPlateGeo, castIronMat);
      innerPlate.position.x = side * 1.44;
      innerPlate.castShadow = true;
      innerPlate.receiveShadow = true;
      dumbbellGroup.add(innerPlate);

      const ring = new THREE.Mesh(accentRingGeo, crimsonAnodizedMat);
      ring.position.x = side * 1.65;
      dumbbellGroup.add(ring);

      const outerPlate = new THREE.Mesh(outerPlateGeo, castIronMat);
      outerPlate.position.x = side * 1.84;
      outerPlate.castShadow = true;
      outerPlate.receiveShadow = true;
      dumbbellGroup.add(outerPlate);

      const capBolt = new THREE.Mesh(capBoltGeo, crimsonAnodizedMat);
      capBolt.position.x = side * 2.08;
      dumbbellGroup.add(capBolt);
    });

    // Position dumbbell towards right half on desktop so hero headline on left breathes cleanly
    const updateHeroPlacement = () => {
      const isWide = (container.clientWidth || window.innerWidth) >= 960;
      dumbbellGroup.position.set(isWide ? 2.15 : 0.2, isWide ? 0.1 : 1.15, 0);
      const scale = isWide ? 1.05 : 0.78;
      dumbbellGroup.scale.setScalar(scale);
    };
    updateHeroPlacement();
    dumbbellGroup.rotation.set(0.32, -0.45, 0.26);
    scene.add(dumbbellGroup);

    // Floating geometric shapes (hex iron discs + crimson wireframe/faceted polyhedra)
    const floatGroup = new THREE.Group();
    const miniPlateGeo = createOctagonPlateGeometry(0.46, 0.11, 0.025);
    const octaGeo = new THREE.OctahedronGeometry(0.28, 0);
    const torusPlateGeo = new THREE.TorusGeometry(0.36, 0.08, 16, 32);
    disposables.push(miniPlateGeo, octaGeo, torusPlateGeo);

    interface FloatingItem {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      rotSpeed: THREE.Vector3;
    }

    const floatingItems: FloatingItem[] = [];
    const shapesSpec = [
      { geo: miniPlateGeo, mat: castIronMat, pos: [-3.4, 1.9, -2.5], scale: 1.0 },
      { geo: octaGeo, mat: crimsonAnodizedMat, pos: [3.9, 2.2, -2.2], scale: 0.9 },
      { geo: torusPlateGeo, mat: castIronMat, pos: [4.4, -1.7, -1.8], scale: 1.15 },
      { geo: miniPlateGeo, mat: crimsonAnodizedMat, pos: [-2.6, -2.1, -3.0], scale: 0.75 },
      { geo: octaGeo, mat: chromeSteelMat, pos: [0.6, 2.7, -3.4], scale: 0.8 },
      { geo: torusPlateGeo, mat: crimsonAnodizedMat, pos: [1.3, -2.4, -2.8], scale: 0.7 },
    ];

    shapesSpec.forEach((spec, idx) => {
      const mesh = new THREE.Mesh(spec.geo, spec.mat);
      mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      mesh.scale.setScalar(spec.scale);
      mesh.rotation.set(idx * 0.6, idx * 0.9, 0.3);
      floatGroup.add(mesh);
      floatingItems.push({
        mesh,
        basePos: new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]),
        phase: idx * 1.15,
        speed: 0.55 + idx * 0.09,
        rotSpeed: new THREE.Vector3(0.18 + idx * 0.03, 0.25 - idx * 0.02, 0.12),
      });
    });
    scene.add(floatGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          width = w;
          height = h;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          updateHeroPlacement();
        }
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle orbital hover and rotation on hero dumbbell
        dumbbellGroup.rotation.y = -0.45 + elapsed * 0.34 + pointer.x * 0.25;
        dumbbellGroup.rotation.x = 0.32 + Math.sin(elapsed * 0.65) * 0.12 - pointer.y * 0.18;
        dumbbellGroup.rotation.z = 0.26 + Math.cos(elapsed * 0.45) * 0.08;

        const isWide = width >= 960;
        const baseY = isWide ? 0.1 : 1.15;
        dumbbellGroup.position.y = THREE.MathUtils.damp(
          dumbbellGroup.position.y,
          baseY + Math.sin(elapsed * 1.1) * 0.14,
          4,
          delta
        );

        for (let i = 0; i < floatingItems.length; i++) {
          const item = floatingItems[i];
          item.mesh.position.y =
            item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * 0.26;
          item.mesh.rotation.x += item.rotSpeed.x * delta;
          item.mesh.rotation.y += item.rotSpeed.y * delta;
          item.mesh.rotation.z += item.rotSpeed.z * delta;
        }

        _targetVec.set(pointer.x * 0.35, 0.35 + pointer.y * 0.22, 8.2);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetVec.x, 3.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetVec.y, 3.2, delta);
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
