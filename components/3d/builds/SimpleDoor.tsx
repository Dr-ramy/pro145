'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { RigidBody, RigidBodyProps, RapierRigidBody, CuboidCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { useFrame } from '@react-three/fiber';

interface SimpleDoorProps extends Partial<RigidBodyProps> {
  url: string;
  position?: [number, number, number];
  scale?: number | [number, number, number];
  rotation?: [number, number, number];
  playerRef: React.RefObject<THREE.Object3D>;
  redirectUrl: string;
}

export default function SimpleDoor({
  url,
  position = [0, 0, 0],
  scale = 1,
  rotation = [0, 0, 0],
  playerRef,
  redirectUrl,
  ...rigidBodyProps
}: SimpleDoorProps) {
  const group = useRef<THREE.Group>(null);
  const doorRefs = useRef<Record<string, THREE.Object3D>>({});
  const rigidBodyRefs = useRef<Record<string, RapierRigidBody>>({});
  const originalPositions = useRef<Record<string, { x: number; y: number; z: number }>>({});
  const doorOpenStates = useRef<Record<string, boolean>>({});
  const hasCollided = useRef(false);
  const router = useRouter();

  const { scene } = useGLTF(url);

  // 🏗️ الحل المعماري: فصل الأبواب عن باقي المجسم مرة واحدة في الذاكرة لتجنب التدمير
  const { doors, staticParts } = useMemo(() => {
    const clonedScene = scene.clone(true);
    const d: THREE.Object3D[] = [];
    const s: THREE.Object3D[] = [];

    // يجب أخذ نسخة ثابتة من المصفوفة لأن React ستقوم باقتلاع المجسمات لاحقاً
    const childrenArray = [...clonedScene.children];

    childrenArray.forEach((child) => {
      // تفعيل الظلال
      child.traverse((node) => {
        if ((node as THREE.Mesh).isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });

      // تصنيف العنصر (باب أم جزء ثابت)
      if (child.name.toLowerCase().includes('door')) {
        d.push(child);
      } else {
        s.push(child);
      }
    });

    return { doors: d, staticParts: s };
  }, [scene]);

  // تخزين الأبواب في الـ Ref بأمان (لتجنب خطأ ESLint الأحمر)
  useEffect(() => {
    doors.forEach((door) => {
      doorRefs.current[door.name] = door;
    });
  }, [doors]);

  useFrame(() => {
    if (!playerRef.current) return;

    const playerPos = new THREE.Vector3();
    playerRef.current.getWorldPosition(playerPos);

    Object.entries(rigidBodyRefs.current).forEach(([name, body]) => {
      const doorObject = doorRefs.current[name];
      if (!doorObject) return;

      const doorPos = new THREE.Vector3();
      doorObject.getWorldPosition(doorPos);

      const distance = playerPos.distanceTo(doorPos);

      const disopen = 8;
      const disclos = 10;

      if (distance < disopen && !doorOpenStates.current[name]) {
        if (!originalPositions.current[name]) {
          const pos = body.translation();
          originalPositions.current[name] = { x: pos.x, y: pos.y, z: pos.z };
        }

        const pos = body.translation();
        body.setTranslation({ x: pos.x - 2.5, y: pos.y, z: pos.z }, true);
        doorOpenStates.current[name] = true;
      }

      if (distance >= disclos && doorOpenStates.current[name]) {
        const original = originalPositions.current[name];
        if (original) {
          body.setTranslation(original, true);
          doorOpenStates.current[name] = false;
        }
      }
    });
  });

  return (
    <group ref={group} position={position} scale={scale} rotation={rotation}>
      
      {/* 1. رسم الأجزاء الثابتة من الموديل */}
      {staticParts.map((child, i) => (
        <primitive key={`static-${i}`} object={child} />
      ))}

      {/* 2. رسم الأبواب المتحركة مع الفيزيائيات */}
      {doors.map((door, i) => (
        <group key={`door-${i}`}>
          <RigidBody
            ref={(ref) => {
              if (ref) rigidBodyRefs.current[door.name] = ref;
            }}
            type="fixed"
            colliders="cuboid"
            {...rigidBodyProps}
          >
            <primitive object={door} />
          </RigidBody>

          {/* الباب الأسود المرئي - كاشف الاصطدام */}
          <RigidBody
            type="fixed"
            colliders={false}
            position={door.position}
            rotation={door.rotation}
          >
            <CuboidCollider
              args={[1, 3, 0.1]}
              position={[1.3, 3, -0.11]}
              onCollisionEnter={({ other }) => {
                const otherName = other.rigidBodyObject?.name;
                if (otherName === 'player' && !hasCollided.current) {
                  hasCollided.current = true;
                  console.log(`🔁 انتقال إلى: ${redirectUrl}`);
                  router.push(redirectUrl);
                }
              }}
            />
            <mesh position={[0, 3, -0.11]}>
              <boxGeometry args={[5, 6, 0.2]} />
              <meshStandardMaterial color="white" transparent opacity={0.5} />
            </mesh>
          </RigidBody>
        </group>
      ))}
    </group>
  );
}