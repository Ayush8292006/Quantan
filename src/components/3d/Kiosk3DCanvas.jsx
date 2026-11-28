import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createKioskFrontTexture, createSideVentTexture } from './kioskTexture';

export default function Kiosk3DCanvas({
  isPrinting = false,
  baseColor = '#FFFFFF',
  interactive = true,
  autoRotate = false,
  scrollProgress = 0,
  className = '',
  onPrintComplete,
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const kioskGroupRef = useRef(null);
  const paperMeshRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0.1, y: -0.35 }); // default 3/4 front isometric angle

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = mount.clientWidth || 360;
    const height = mount.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 9.2);

    // 2. High-DPI WebGL Renderer with Alpha
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Studio Lighting (PBR 3-Point Lights + Quantan Signature Rim)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    // Key Light (Warm Front-Right)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Fill Light (Cool Soft Left)
    const fillLight = new THREE.DirectionalLight(0x22c3ee, 0.6);
    fillLight.position.set(-6, 2, 4);
    scene.add(fillLight);

    // Rim/Backlight (Quantan Pink/Purple Signature Edge Glint)
    const rimLight = new THREE.DirectionalLight(0xff2e8a, 1.2);
    rimLight.position.set(2, 4, -5);
    scene.add(rimLight);

    // 4. Build 3D Kiosk Assembly Group
    const kioskGroup = new THREE.Group();
    kioskGroupRef.current = kioskGroup;
    kioskGroup.position.y = 0.1;
    scene.add(kioskGroup);

    // Textures
    const frontTexture = createKioskFrontTexture(baseColor);
    const sideTexture = createSideVentTexture();

    // Materials
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(baseColor),
      roughness: 0.25,
      metalness: 0.15,
    });

    const frontMaterial = new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.2,
      metalness: 0.1,
    });

    const leftVentMaterial = new THREE.MeshStandardMaterial({
      map: sideTexture,
      roughness: 0.3,
      metalness: 0.1,
    });

    const blackFrameMaterial = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.4,
      metalness: 0.2,
    });

    // Box body: materials array: [right, left, top, bottom, front, back]
    const materials = [
      bodyMaterial,      // Right side
      leftVentMaterial,  // Left side (with ventilation holes)
      bodyMaterial,      // Top
      bodyMaterial,      // Bottom
      frontMaterial,     // Front Face with QR, Logo, and Slot
      bodyMaterial,      // Back
    ];

    // Main Kiosk Body Mesh
    const bodyGeometry = new THREE.BoxGeometry(1.8, 4.6, 1.6);
    const bodyMesh = new THREE.Mesh(bodyGeometry, materials);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    kioskGroup.add(bodyMesh);

    // Black outer border bezel (surrounding front face)
    const frameGeo = new THREE.BoxGeometry(1.86, 4.66, 0.08);
    const frontFrame = new THREE.Mesh(frameGeo, blackFrameMaterial);
    frontFrame.position.z = 0.81;
    // We only need the outer rim; keep it subtly framing the face
    kioskGroup.add(frontFrame);
    // Bring front face forward slightly so it renders cleanly
    const frontFaceGeo = new THREE.PlaneGeometry(1.78, 4.58);
    const frontFaceMesh = new THREE.Mesh(frontFaceGeo, frontMaterial);
    frontFaceMesh.position.z = 0.852;
    kioskGroup.add(frontFaceMesh);

    // 4 Corner Metal/Rubber Feet
    const footGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.22, 16);
    const footMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 });

    const feetPositions = [
      [-0.7, -2.4, 0.6],
      [0.7, -2.4, 0.6],
      [-0.7, -2.4, -0.6],
      [0.7, -2.4, -0.6],
    ];

    feetPositions.forEach(([x, y, z]) => {
      const foot = new THREE.Mesh(footGeo, footMat);
      foot.position.set(x, y, z);
      foot.castShadow = true;
      kioskGroup.add(foot);
    });

    // 3D Animated Paper Mesh inside slot
    const paperGeo = new THREE.PlaneGeometry(0.85, 1.2);
    const paperMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
    const paperMesh = new THREE.Mesh(paperGeo, paperMat);
    // Slot is located at y: -0.22, z: 0.86
    paperMesh.position.set(0, -0.22, 0.86);
    paperMesh.rotation.x = Math.PI * 0.46; // tilted downward out of slot
    paperMesh.scale.set(0, 0, 0); // hidden initially
    kioskGroup.add(paperMesh);
    paperMeshRef.current = paperMesh;

    // Contact Floor Shadow Plane
    const shadowGeo = new THREE.PlaneGeometry(5, 5);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.25 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.52;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // 5. Drag to Rotate Interaction
    const onMouseDown = (e) => {
      if (!interactive) return;
      setIsDragging(true);
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging || !interactive) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      targetRotation.current.y += deltaX * 0.008;
      targetRotation.current.x = Math.max(-0.4, Math.min(0.4, targetRotation.current.x + deltaY * 0.006));

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => setIsDragging(false);

    // Touch Support for Mobile
    const onTouchStart = (e) => {
      if (!interactive || !e.touches[0]) return;
      setIsDragging(true);
      previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchMove = (e) => {
      if (!isDragging || !interactive || !e.touches[0]) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

      targetRotation.current.y += deltaX * 0.01;
      targetRotation.current.x = Math.max(-0.4, Math.min(0.4, targetRotation.current.x + deltaY * 0.008));

      previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => setIsDragging(false);

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize Handler
    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 6. Animation Loop (Smooth Lerp Physics)
    let animationId;
    let paperProgress = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (kioskGroup) {
        // Smooth lerp rotation toward target angle
        kioskGroup.rotation.y += (targetRotation.current.y - kioskGroup.rotation.y) * 0.08;
        kioskGroup.rotation.x += (targetRotation.current.x - kioskGroup.rotation.x) * 0.08;

        // Auto rotate if enabled and not currently dragging
        if (autoRotate && !isDragging) {
          targetRotation.current.y += 0.004;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      dom.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [baseColor, autoRotate, interactive]);

  // Handle 3D Paper Ejection on isPrinting change
  useEffect(() => {
    const paper = paperMeshRef.current;
    if (!paper) return;

    if (isPrinting) {
      paper.scale.set(1, 1, 1);
      paper.position.set(0, -0.22, 0.86);

      let step = 0;
      const printInterval = setInterval(() => {
        step += 0.04;
        // Slide out along Z and Y
        paper.position.z = 0.86 + step * 0.6;
        paper.position.y = -0.22 - step * 0.5;

        if (step >= 1.2) {
          clearInterval(printInterval);
          if (onPrintComplete) onPrintComplete();
        }
      }, 35);

      return () => clearInterval(printInterval);
    } else {
      paper.scale.set(0, 0, 0);
    }
  }, [isPrinting, onPrintComplete]);

  // Handle Scroll Driven Rotation
  useEffect(() => {
    if (kioskGroupRef.current && !isDragging) {
      // Rotate kiosk based on scroll progress smoothly
      targetRotation.current.y = -0.35 + scrollProgress * Math.PI * 1.5;
    }
  }, [scrollProgress, isDragging]);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none ${className}`}
      title="Click and drag to rotate 3D Kiosk in 360°"
    />
  );
}
