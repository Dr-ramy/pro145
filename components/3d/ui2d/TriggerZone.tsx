'use client';

import React, { useRef } from 'react';
import { RigidBody, BallCollider } from '@react-three/rapier';

interface TriggerZoneProps {
  id: string; 
  position: [number, number, number];
  onTrigger: (id: string) => void;
  size?: number; 
  debug?: boolean; 
}

export default function TriggerZone({ 
  id, 
  position, 
  onTrigger, 
  size = 4, 
  debug = false 
}: TriggerZoneProps) {
  
  const hasTriggered = useRef(false);

  return (
    <RigidBody 
      type="fixed" 
      colliders={false} 
      position={position}
    >
      <BallCollider
        args={[size]}
        sensor 
        onIntersectionEnter={() => {
          // 🏗️ تم حذف شرط الاسم المعقد.. بمجرد أن يلمس اللاعب الكرة، سيفتح المودال!
          if (!hasTriggered.current) {
            hasTriggered.current = true;
            console.log(`💥 اصطدام ناجح! فتح مودال: ${id}`);
            onTrigger(id);
          }
        }}
        onIntersectionExit={() => {
           // إعادة التفعيل عندما يبتعد اللاعب
          hasTriggered.current = false;
          console.log(`🚶‍♂️ اللاعب خرج من منطقة: ${id}`);
        }}
      />

      {/* المجسم المرئي للاختبار */}
      {debug && (
        <mesh>
          <sphereGeometry args={[size, 16, 16]} />
          <meshStandardMaterial 
            color="#eab308" 
            transparent 
            opacity={0.3} 
            wireframe 
          />
        </mesh>
      )}
    </RigidBody>
  );
}