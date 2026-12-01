import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function makeLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#e9e5d8';
  ctx.fillRect(0, 0, 1024, 512);
  ctx.fillStyle = '#0a3435';
  ctx.fillRect(0, 0, 1024, 13);
  ctx.fillRect(0, 499, 1024, 13);
  ctx.strokeStyle = '#a98c5a';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 26, 976, 460);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9a8052';
  ctx.font = '600 24px Arial';
  ctx.letterSpacing = '9px';
  ctx.fillText('PURE HYDRATION  /  THOUGHTFUL DESIGN', 512, 116);
  ctx.fillStyle = '#103d3b';
  ctx.font = '600 74px Georgia';
  ctx.fillText('PURE CUSTOM', 512, 235);
  ctx.fillText('CREATION', 512, 318);
  ctx.fillStyle = '#92784d';
  ctx.font = '500 21px Arial';
  ctx.letterSpacing = '6px';
  ctx.fillText('YOUR BRAND. EVERY TABLE.', 512, 390);
  ctx.fillStyle = '#526765';
  ctx.font = '18px Arial';
  ctx.letterSpacing = '2px';
  ctx.fillText('CUSTOM BRANDED WATER  •  SRI LANKA', 512, 445);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function buildBottle(scene: THREE.Scene) {
  const bottle = new THREE.Group();
  const points = [
    new THREE.Vector2(0, 0.08), new THREE.Vector2(0.32, 0.08),
    new THREE.Vector2(0.39, 0.11), new THREE.Vector2(0.425, 0.2),
    new THREE.Vector2(0.425, 2.48), new THREE.Vector2(0.414, 2.63),
    new THREE.Vector2(0.37, 2.76), new THREE.Vector2(0.25, 2.9),
    new THREE.Vector2(0.185, 3.0), new THREE.Vector2(0.18, 3.13),
    new THREE.Vector2(0.18, 3.2),
  ];
  const shellGeometry = new THREE.LatheGeometry(points, 96);
  shellGeometry.computeVertexNormals();
  const shell = new THREE.Mesh(shellGeometry, new THREE.MeshPhysicalMaterial({
    color: 0xc7f2e9, metalness: 0, roughness: 0.055, transmission: 0.96,
    thickness: 0.32, ior: 1.33, clearcoat: 1, clearcoatRoughness: 0.06,
    transparent: true, opacity: 0.94, side: THREE.DoubleSide,
  }));
  shell.castShadow = true;
  shell.receiveShadow = true;
  bottle.add(shell);

  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.397, 0.397, 2.16, 72, 1, false),
    new THREE.MeshPhysicalMaterial({ color: 0x71c7c0, roughness: 0.12, metalness: 0.02, transmission: 0.34, thickness: 0.5, transparent: true, opacity: 0.58 })
  );
  water.position.y = 1.23;
  bottle.add(water);
  const meniscus = new THREE.Mesh(
    new THREE.CircleGeometry(0.394, 72),
    new THREE.MeshPhysicalMaterial({ color: 0xc5fff3, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
  );
  meniscus.rotation.x = -Math.PI / 2;
  meniscus.position.y = 2.31;
  bottle.add(meniscus);

  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.429, 0.429, 0.88, 96, 1, true),
    new THREE.MeshStandardMaterial({ map: makeLabelTexture(), roughness: 0.42, metalness: 0.04, side: THREE.DoubleSide })
  );
  label.position.y = 1.48;
  label.rotation.y = Math.PI;
  bottle.add(label);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.188, 0.188, 0.29, 64, 1),
    new THREE.MeshPhysicalMaterial({ color: 0x102f30, roughness: 0.27, metalness: 0.22, clearcoat: 0.5 })
  );
  cap.position.y = 3.34;
  cap.castShadow = true;
  bottle.add(cap);
  const capTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.185, 0.018, 64),
    new THREE.MeshStandardMaterial({ color: 0x244e4b, roughness: 0.3, metalness: 0.16 })
  );
  capTop.position.y = 3.495;
  bottle.add(capTop);
  for (let i = 0; i < 24; i++) {
    const ridge = new THREE.Mesh(
      new THREE.TorusGeometry(0.188, 0.0038, 4, 12),
      new THREE.MeshStandardMaterial({ color: 0x416a64, roughness: 0.36, metalness: 0.2 })
    );
    ridge.rotation.x = Math.PI / 2;
    ridge.position.y = 3.22 + i * 0.009;
    bottle.add(ridge);
  }
  const neckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.182, 0.012, 8, 64),
    new THREE.MeshStandardMaterial({ color: 0xb7e6d9, roughness: 0.2, metalness: 0.12 })
  );
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.y = 3.16;
  bottle.add(neckRing);

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.398, 0.012, 8, 96),
    new THREE.MeshPhysicalMaterial({ color: 0xb9eee2, roughness: 0.16, transmission: 0.45, transparent: true, opacity: 0.8 })
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.13;
  bottle.add(baseRing);
  bottle.position.set(1.42, -1.77, 0);
  bottle.rotation.z = -0.035;
  bottle.scale.setScalar(1.08);
  scene.add(bottle);
  return bottle;
}

export function PCCinematicScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      container.dataset.webgl = 'unavailable';
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#062b2d');
    scene.fog = new THREE.FogExp2('#062b2d', 0.035);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0.1, 9.5);
    camera.lookAt(0.25, 0.05, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor('#062b2d', 0);
    renderer.domElement.className = 'pcc-scene-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    const env = pmrem.fromScene(environment, 0.04).texture;
    scene.environment = env;
    environment.dispose();
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xc9fff3, 0x082b2d, 1.6));
    const key = new THREE.DirectionalLight(0xfff3d9, 4.2);
    key.position.set(-3.5, 5.5, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.PointLight(0x5edac7, 34, 12, 2);
    rim.position.set(3.8, 1.2, -1.5);
    scene.add(rim);
    const warm = new THREE.PointLight(0xd7ad72, 24, 10, 2);
    warm.position.set(-3, -1, 2);
    scene.add(warm);

    const bottle = buildBottle(scene);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x082f31, roughness: 0.28, metalness: 0.32 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.86;
    floor.position.z = -0.1;
    floor.receiveShadow = true;
    scene.add(floor);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.012, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0x6bcfc0, transparent: true, opacity: 0.32 })
    );
    halo.position.set(1.42, -1.73, -0.45);
    halo.rotation.x = Math.PI / 2;
    halo.scale.set(1.5, 0.8, 1);
    scene.add(halo);

    const dustGeometry = new THREE.BufferGeometry();
    const dustCount = 460;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustSizes = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 13;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.5;
      dustSizes[i] = Math.random();
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({
      color: 0xa7e9dc, size: 0.018, transparent: true, opacity: 0.5, sizeAttenuation: true,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(dust);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => { target.x = 0; target.y = 0; };
    container.addEventListener('pointermove', onPointer);
    container.addEventListener('pointerleave', onLeave);

    const resize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.position.z = width < 640 ? 11.5 : width < 900 ? 10.5 : 9.5;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const time = clock.getElapsedTime();
      if (!reducedMotion) {
        pointer.x += (target.x - pointer.x) * 0.035;
        pointer.y += (target.y - pointer.y) * 0.035;
        bottle.rotation.y = Math.sin(time * 0.22) * 0.16 + pointer.x * 0.18;
        bottle.rotation.x = pointer.y * 0.045;
        bottle.position.y = -1.77 + Math.sin(time * 0.72) * 0.035;
        halo.rotation.z = time * 0.045;
        dust.rotation.y = time * 0.012;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener('pointermove', onPointer);
      container.removeEventListener('pointerleave', onLeave);
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => {
            if ('map' in material && material.map) material.map.dispose();
            material.dispose();
          });
        }
      });
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="pcc-scene-host" aria-hidden="true" />;
}
