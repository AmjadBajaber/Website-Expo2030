 import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { FireworkSystem } from "@/lib/FireworkSystem";

const InteractiveMap = () => {
const mountRef = useRef<HTMLDivElement | null>(null);
  const fireworkSystemRef = useRef<FireworkSystem | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // المشهد
    const scene = new THREE.Scene();

    // الكاميرا
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 120);

    // الريندرر
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // إضاءة
    const light = new THREE.AmbientLight(0xffffff, 1);
    scene.add(light);

    // تحميل الخريطة
    const loader = new THREE.TextureLoader();
    const mapTexture = loader.load("/map.jpg"); // ضعيها داخل public/map.jpg
    const mapPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 200),
      new THREE.MeshBasicMaterial({ map: mapTexture })
    );
    scene.add(mapPlane);

    // الألعاب النارية
    const fireworkSystem = new FireworkSystem(scene);
    fireworkSystemRef.current = fireworkSystem;

    // التحكم التفاعلي بالكاميرا
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 80;
    controls.maxDistance = 400;
    controls.enablePan = true;
    controls.enableRotate = true;

    // التحديث المستمر
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();

      fireworkSystem.update(delta);
      controls.update(); // مهم جدًا لتحديث التفاعل
      renderer.render(scene, camera);
    };
    animate();

    // تعديل الحجم عند تغيير حجم الشاشة
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // تنظيف عند الخروج
    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  // إطلاق الألعاب النارية عند الضغط
  const handleFire = () => {
    if (!fireworkSystemRef.current) return;
    const start = new THREE.Vector3(0, 0, 0);
    const target = new THREE.Vector3(0, 50, 0);
    fireworkSystemRef.current.launch(start, target);
  };

  return (
    <div className="relative">
      <div ref={mountRef} className="w-full h-[80vh]" />
      <button
        onClick={handleFire}
        className="absolute top-4 right-4 bg-white text-black px-4 py-2 rounded z-50 shadow-md"
      >
        🎆 أطلق الألعاب النارية
      </button>
    </div>
  );
};

export default InteractiveMap;
