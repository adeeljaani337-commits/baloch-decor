import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, Palette, Sun, RefreshCw } from 'lucide-react';

interface ThreeCarShowcaseProps {
  lang: 'en' | 'ur';
}

export const ThreeCarShowcase: React.FC<ThreeCarShowcaseProps> = ({ lang }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeColor, setActiveColor] = useState<string>('#111111');
  const [ambientColor, setAmbientColor] = useState<string>('#00f0ff');
  const [isRotating, setIsRotating] = useState<boolean>(true);

  // References to three object materials so we can update them live
  const seatMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const ambientLightRef = useRef<THREE.PointLight | null>(null);
  const ambientGlowMeshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 420;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // transparent to blend with dark luxury canvas

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 5.5);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    mountRef.current.replaceChildren(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(5, 8, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x444444, 1.2);
    dirLight2.position.set(-5, -2, -5);
    scene.add(dirLight2);

    // Dynamic RGB Ambient Point Light
    const pointLight = new THREE.PointLight(new THREE.Color(ambientColor), 3, 10);
    pointLight.position.set(0, 1, 0);
    scene.add(pointLight);
    ambientLightRef.current = pointLight;

    // 5. Build Stylized Automobile Interior / Seat / Steering Showcase Group
    const showcaseGroup = new THREE.Group();

    // Floor Base (Pedestal)
    const floorGeo = new THREE.CylinderGeometry(2.6, 2.8, 0.15, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      metalness: 0.9,
      roughness: 0.2
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.8;
    floorMesh.receiveShadow = true;
    showcaseGroup.add(floorMesh);

    // Glowing LED Ring on Pedestal
    const ringGeo = new THREE.TorusGeometry(2.55, 0.03, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(ambientColor) });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -0.72;
    showcaseGroup.add(ringMesh);
    ambientGlowMeshRef.current = ringMesh;

    // Luxury Seat Model Construction
    // Seat Cushion Base
    const seatBaseGeo = new THREE.BoxGeometry(1.6, 0.4, 1.6);
    const seatMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(activeColor),
      roughness: 0.4,
      metalness: 0.1
    });
    seatMaterialRef.current = seatMat;

    const seatBase = new THREE.Mesh(seatBaseGeo, seatMat);
    seatBase.position.set(0, -0.4, 0);
    seatBase.castShadow = true;
    showcaseGroup.add(seatBase);

    // Seat Backrest
    const backrestGeo = new THREE.BoxGeometry(1.5, 2.2, 0.35);
    const backrest = new THREE.Mesh(backrestGeo, seatMat);
    backrest.position.set(0, 0.7, -0.65);
    backrest.rotation.x = -0.12;
    backrest.castShadow = true;
    showcaseGroup.add(backrest);

    // Headrest
    const headrestGeo = new THREE.BoxGeometry(0.8, 0.5, 0.3);
    const headrest = new THREE.Mesh(headrestGeo, seatMat);
    headrest.position.set(0, 2.0, -0.8);
    headrest.castShadow = true;
    showcaseGroup.add(headrest);

    // Diamond Quilted Chrome Trim / Bolster Rails
    const bolsterMat = new THREE.MeshStandardMaterial({
      color: 0xdddddd,
      metalness: 0.95,
      roughness: 0.1
    });

    const leftBolsterGeo = new THREE.BoxGeometry(0.25, 2.0, 0.4);
    const leftBolster = new THREE.Mesh(leftBolsterGeo, bolsterMat);
    leftBolster.position.set(-0.75, 0.7, -0.55);
    leftBolster.rotation.x = -0.12;
    showcaseGroup.add(leftBolster);

    const rightBolster = new THREE.Mesh(leftBolsterGeo, bolsterMat);
    rightBolster.position.set(0.75, 0.7, -0.55);
    rightBolster.rotation.x = -0.12;
    showcaseGroup.add(rightBolster);

    // Floating Carbon Fiber Steering Wheel
    const steeringTorusGeo = new THREE.TorusGeometry(0.65, 0.08, 16, 64);
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.2,
      metalness: 0.8
    });
    const steeringWheel = new THREE.Mesh(steeringTorusGeo, carbonMat);
    steeringWheel.position.set(0, 0.8, 1.1);
    steeringWheel.rotation.x = 0.35;
    showcaseGroup.add(steeringWheel);

    // Steering Emblem Badge
    const emblemGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 32);
    const emblemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1.0, roughness: 0.0 });
    const emblem = new THREE.Mesh(emblemGeo, emblemMat);
    emblem.position.set(0, 0.8, 1.1);
    emblem.rotation.x = Math.PI / 2 + 0.35;
    showcaseGroup.add(emblem);

    scene.add(showcaseGroup);

    // 6. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (isRotating) {
        showcaseGroup.rotation.y += 0.008;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 7. Handle Resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [isRotating]);

  // Handle seat material color change
  useEffect(() => {
    if (seatMaterialRef.current) {
      seatMaterialRef.current.color.set(activeColor);
    }
  }, [activeColor]);

  // Handle ambient light color change
  useEffect(() => {
    if (ambientLightRef.current) {
      ambientLightRef.current.color.set(ambientColor);
    }
    if (ambientGlowMeshRef.current) {
      (ambientGlowMeshRef.current.material as THREE.MeshBasicMaterial).color.set(ambientColor);
    }
  }, [ambientColor]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-neutral-900/90 via-neutral-950 to-black border border-neutral-800 shadow-2xl p-4 md:p-6 group">
      {/* Header Overlay */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2 z-10 relative">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-lg bg-white/10 text-white backdrop-blur-md">
            <Sparkles className="w-5 h-5 text-neutral-200 animate-pulse" />
          </span>
          <div>
            <h3 className="text-sm md:text-base font-bold text-white tracking-wider uppercase">
              {lang === 'ur' ? '3D کسٹمائزیشن پریویو' : 'Interactive 3D Interior Customizer'}
            </h3>
            <p className="text-xs text-neutral-400">
              {lang === 'ur' ? 'رنگ اور ایمبیئنٹ لائٹس تبدیل کر کے دیکھیں' : 'Rotate, change seat leather & ambient LED lighting live'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsRotating(!isRotating)}
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
          {isRotating ? (lang === 'ur' ? 'گھوم رہا ہے' : 'Rotating') : (lang === 'ur' ? 'روکیں' : 'Paused')}
        </button>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-[320px] md:h-[380px] cursor-grab active:cursor-grabbing flex items-center justify-center relative"
      />

      {/* Controls Bar Overlay */}
      <div className="mt-2 pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-4 z-10 relative">
        {/* Seat Color Selector */}
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-neutral-400" />
          <span className="text-xs font-semibold text-neutral-300">
            {lang === 'ur' ? 'سیٹ لیدر کلر:' : 'Seat Color:'}
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { label: 'Deep Black', hex: '#111111' },
              { label: 'Pure White', hex: '#f0f0f0' },
              { label: 'Luxury Tan', hex: '#8b5a2b' },
              { label: 'Royal Red', hex: '#800020' }
            ].map(col => (
              <button
                key={col.hex}
                onClick={() => setActiveColor(col.hex)}
                title={col.label}
                className={`w-6 h-6 rounded-full border-2 transition-all transform hover:scale-110 ${
                  activeColor === col.hex ? 'border-white scale-110 ring-2 ring-white/30' : 'border-neutral-600 opacity-80'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
          </div>
        </div>

        {/* Ambient LED Color Selector */}
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-neutral-400" />
          <span className="text-xs font-semibold text-neutral-300">
            {lang === 'ur' ? 'ایمبیئنٹ لائٹ:' : 'Ambient LED:'}
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { name: 'Cyan', hex: '#00f0ff' },
              { name: 'Magenta', hex: '#ff007f' },
              { name: 'Gold', hex: '#ffb700' },
              { name: 'Emerald', hex: '#00ff66' },
              { name: 'White', hex: '#ffffff' }
            ].map(led => (
              <button
                key={led.hex}
                onClick={() => setAmbientColor(led.hex)}
                title={led.name}
                className={`w-6 h-6 rounded-full border transition-all transform hover:scale-110 ${
                  ambientColor === led.hex ? 'border-white scale-110 ring-2 ring-white/50' : 'border-neutral-700'
                }`}
                style={{
                  backgroundColor: led.hex,
                  boxShadow: ambientColor === led.hex ? `0 0 10px ${led.hex}` : 'none'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
