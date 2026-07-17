import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import styles from './ObjectViewer.module.css';

/**
 * Local interactive viewer for .glb / .gltf files.
 * Transparent WebGL canvas — only the object is drawn (no room / HDRI plate).
 */
export function ObjectViewer({ src, autoRotate = true, fill = false }) {
  const mountRef = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | missing

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let raf = 0;
    let modelRoot = null;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 200);
    camera.position.set(1.8, 1.1, 2.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 0.4;
    controls.maxDistance = 12;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.9;
    controls.target.set(0, 0, 0);

    // Soft studio lights — object only, no environment mesh
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const hemi = new THREE.HemisphereLight(0xf2f1ed, 0x222222, 0.55);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(4, 6, 3);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc4a574, 0.45);
    fill.position.set(-3, 2, -2);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.35);
    rim.position.set(0, 3, -5);
    scene.add(rim);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const frameObject = (object) => {
      const box = new THREE.Box3().setFromObject(object);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      object.position.sub(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const fit = 2.2 / maxDim;
      object.scale.setScalar(fit);

      const boxed = new THREE.Box3().setFromObject(object);
      const mid = boxed.getCenter(new THREE.Vector3());
      controls.target.copy(mid);
      camera.position.set(mid.x + 1.6, mid.y + 0.85, mid.z + 2.1);
      controls.update();
    };

    const addPlaceholder = () => {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: 0xc4a574,
        metalness: 0.55,
        roughness: 0.35,
      });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), mat);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.85, 0.08, 16, 48),
        new THREE.MeshStandardMaterial({ color: 0xeeece6, metalness: 0.2, roughness: 0.45 }),
      );
      ring.rotation.x = Math.PI / 2.4;
      group.add(core, ring);
      scene.add(group);
      modelRoot = group;
      frameObject(group);
      setStatus('missing');
    };

    const loadModel = (url) => {
      setStatus('loading');
      const loader = new GLTFLoader();
      loader.load(
        url,
        (gltf) => {
          if (disposed) return;
          if (modelRoot) {
            scene.remove(modelRoot);
            modelRoot.traverse((o) => {
              if (o.geometry) o.geometry.dispose();
              if (o.material) {
                const mats = Array.isArray(o.material) ? o.material : [o.material];
                mats.forEach((m) => m.dispose?.());
              }
            });
          }
          modelRoot = gltf.scene;
          scene.add(modelRoot);
          frameObject(modelRoot);
          setStatus('ready');
        },
        undefined,
        () => {
          if (disposed) return;
          addPlaceholder();
        },
      );
    };

    if (src) loadModel(src);
    else addPlaceholder();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      controls.update();
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m.dispose?.());
        }
      });
    };
  }, [src, autoRotate]);

  return (
    <div className={`${styles.wrap} ${fill ? styles.fill : ''}`}>
      <div ref={mountRef} className={styles.canvas} />
      {status === 'loading' && <p className={styles.status}>Loading model…</p>}
      {status === 'missing' && (
        <p className={styles.status}>
          Add a <code>.glb</code> file at <code>{src || '/models/your-model.glb'}</code>
        </p>
      )}
      <p className={styles.hint}>Drag to orbit · Scroll to zoom</p>
    </div>
  );
}
