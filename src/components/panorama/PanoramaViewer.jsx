import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import * as THREE from 'three';
import styles from './PanoramaViewer.module.css';
export const PanoramaViewer = forwardRef(function PanoramaViewer({ src = null, autoRotate = true }, ref) {
    const containerRef = useRef(null);
    const hintRef = useRef(null);
    const needleRef = useRef(null);
    const apiRef = useRef(null);
    useImperativeHandle(ref, () => ({
        loadPanorama: (s) => apiRef.current?.loadPanorama(s),
        setAutoRotate: (v) => apiRef.current?.setAutoRotate(v),
        zoomBy: (d) => apiRef.current?.zoomBy(d),
    }));
    useEffect(() => {
        const container = containerRef.current;
        if (!container)
            return;
        let lon = 0;
        let lat = 0;
        let lonTgt = 0;
        let latTgt = 0;
        let isDragging = false;
        let lastX = 0;
        let lastY = 0;
        let rotating = autoRotate;
        let afId = 0;
        let hintTimer;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.offsetWidth, container.offsetHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        container.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000);
        const geo = new THREE.SphereGeometry(500, 64, 32);
        geo.scale(-1, 1, 1);
        const sphere = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x111111 }));
        scene.add(sphere);
        const applyPlaceholder = () => {
            const W = 2048;
            const H = 1024;
            const canvas = document.createElement('canvas');
            canvas.width = W;
            canvas.height = H;
            const ctx = canvas.getContext('2d');
            const sky = ctx.createLinearGradient(0, 0, 0, H);
            sky.addColorStop(0, '#0c0c0c');
            sky.addColorStop(0.5, '#1a1a1a');
            sky.addColorStop(1, '#0c0c0c');
            ctx.fillStyle = sky;
            ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = 'rgba(196,165,116,0.45)';
            ctx.font = 'bold 22px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('[ 360° PANORAMA ]', W / 2, H / 2);
            ctx.font = '14px sans-serif';
            ctx.fillStyle = 'rgba(238,236,230,0.35)';
            ctx.fillText('Drag to rotate  ·  Scroll to zoom', W / 2, H / 2 + 36);
            const tex = new THREE.CanvasTexture(canvas);
            tex.colorSpace = THREE.SRGBColorSpace;
            sphere.material = new THREE.MeshBasicMaterial({ map: tex });
        };
        const loadTexture = (url) => {
            container.classList.add(styles.loading);
            const loader = new THREE.TextureLoader();
            loader.load(url, (tex) => {
                tex.colorSpace = THREE.SRGBColorSpace;
                sphere.material = new THREE.MeshBasicMaterial({ map: tex });
                container.classList.remove(styles.loading);
            }, undefined, () => {
                applyPlaceholder();
                container.classList.remove(styles.loading);
            });
        };
        if (src)
            loadTexture(src);
        else
            applyPlaceholder();
        const updateCompass = () => {
            if (needleRef.current)
                needleRef.current.style.transform = `rotate(${-lonTgt}deg)`;
        };
        const onDown = (x, y) => {
            isDragging = true;
            lastX = x;
            lastY = y;
            container.classList.add(styles.dragging);
            if (hintTimer)
                clearTimeout(hintTimer);
            hintRef.current?.classList.add(styles.hidden);
        };
        const onMove = (x, y) => {
            if (!isDragging)
                return;
            lonTgt -= (x - lastX) * 0.2;
            latTgt = Math.max(-85, Math.min(85, latTgt + (y - lastY) * 0.2));
            lastX = x;
            lastY = y;
            updateCompass();
        };
        const onUp = () => {
            isDragging = false;
            container.classList.remove(styles.dragging);
        };
        const el = renderer.domElement;
        const onMouseDown = (e) => onDown(e.clientX, e.clientY);
        const onMouseMove = (e) => onMove(e.clientX, e.clientY);
        const onTouchStart = (e) => {
            e.preventDefault();
            onDown(e.touches[0].clientX, e.touches[0].clientY);
        };
        const onTouchMove = (e) => {
            e.preventDefault();
            onMove(e.touches[0].clientX, e.touches[0].clientY);
        };
        const onWheel = (e) => {
            e.preventDefault();
            camera.fov = Math.max(30, Math.min(100, camera.fov + e.deltaY * 0.05));
            camera.updateProjectionMatrix();
        };
        el.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onUp);
        el.addEventListener('touchstart', onTouchStart, { passive: false });
        el.addEventListener('touchmove', onTouchMove, { passive: false });
        el.addEventListener('touchend', onUp);
        el.addEventListener('wheel', onWheel, { passive: false });
        const resizeObs = new ResizeObserver(() => {
            const w = container.offsetWidth;
            const h = container.offsetHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        });
        resizeObs.observe(container);
        const tick = () => {
            afId = requestAnimationFrame(tick);
            if (rotating && !isDragging)
                lonTgt -= 0.008;
            lon += (lonTgt - lon) * 0.06;
            lat += (latTgt - lat) * 0.06;
            const phi = THREE.MathUtils.degToRad(90 - lat);
            const theta = THREE.MathUtils.degToRad(lon);
            camera.lookAt(500 * Math.sin(phi) * Math.cos(theta), 500 * Math.cos(phi), 500 * Math.sin(phi) * Math.sin(theta));
            renderer.render(scene, camera);
        };
        tick();
        hintTimer = setTimeout(() => hintRef.current?.classList.add(styles.hidden), 4000);
        apiRef.current = {
            loadPanorama: loadTexture,
            setAutoRotate: (v) => {
                rotating = v;
            },
            zoomBy: (delta) => {
                camera.fov = Math.max(30, Math.min(100, camera.fov + delta));
                camera.updateProjectionMatrix();
            },
        };
        return () => {
            cancelAnimationFrame(afId);
            if (hintTimer)
                clearTimeout(hintTimer);
            resizeObs.disconnect();
            el.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onUp);
            el.removeEventListener('touchstart', onTouchStart);
            el.removeEventListener('touchmove', onTouchMove);
            el.removeEventListener('touchend', onUp);
            el.removeEventListener('wheel', onWheel);
            renderer.dispose();
            if (renderer.domElement.parentNode) {
                renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (<div ref={containerRef} className={`${styles.viewer} panorama-viewer`}>
      <div ref={hintRef} className={styles.hint}>
        Drag to look around · Scroll to zoom
      </div>
      <div className={styles.compass}>
        <div ref={needleRef} className={styles.needle}/>
        <span>N</span>
      </div>
    </div>);
});
