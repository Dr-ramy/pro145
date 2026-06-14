'use client';

import React, { useRef, useState, useCallback } from 'react';
import { Environment } from '@react-three/drei';
import { Physics, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { XR, createXRStore } from '@react-three/xr';
import PlayerVRControls from '@/components/3d/player/PlayerVRControls';

// 🏗️ واجهات المستخدم (UI 2D Overlays)
//import ChatModal from "@/components/3d/ui2d/ChatModal";
import NavMenu from "@/components/3d/ui2d/NavMenu";
import Learn3DModal from '@/components/3d/ui2d/3dlearnModal'; // المودال السحري الجديد

// Components
import Player from '@/components/3d/player/Player';
import Skybox from '@/components/3d/env/Skybox';
import GroundPlane from '@/components/3d/env/GroundPlane';
import CameraJoystick from '@/components/3d/player/CameraJoystick';
import Joystick from '@/components/3d/player/JoystickControls';
import GLBModel from '@/components/3d/builds/GLBModel';
//import SimpleDoor from '@/components/3d/builds/SimpleDoor';
//import Signboard from '@/components/3d/builds/Signboard';
import NPCModel from '@/components/3d/npc/NPCModel';
import TriggerZone from '@/components/3d/ui2d/TriggerZone'; // حساس الاصطدام الجديد

export default function HomePage() {
  const store = createXRStore();
  const lastPosRef = useRef(new THREE.Vector3(0, 0, 0));
  const [, setPlayerPos] = useState(new THREE.Vector3(0, 0, 0));
  const [cameraJoystickInput, setCameraJoystickInput] = useState({ x: 0, y: 0 });
  const [movementInput, setMovementInput] = useState({ x: 0, y: 0 });
  const [sensitivity] = useState(0.005);

  const playerRef = useRef<THREE.Object3D>(null!);
  const npcRefs = useRef<{ [key: string]: RapierRigidBody | null }>({});

  const [activeNpc, setActiveNpc] = useState<string | null>(null);
  const [showDialogue, setShowDialogue] = useState(false);

  // 🏗️ حالة جديدة لمعرفة أي مودال يجب فتحه
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const handlePositionChange = useCallback((pos: THREE.Vector3) => {
    if (pos.distanceToSquared(lastPosRef.current) > 0.0001) {
      lastPosRef.current.copy(pos);
      setPlayerPos(pos.clone());
    }
  }, []);

  return (
    <main style={{ width: '100vw', height: '100vh' }}>
      {/* Joysticks */}
      <Joystick
        onMove={(data) => setMovementInput(data)}
        onStop={() => setMovementInput({ x: 0, y: 0 })}
        style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 10 }}
      />
      <CameraJoystick
        onRotate={(data) => setCameraJoystickInput(data)}
        style={{ position: 'absolute', bottom: 20, right: 20, zIndex: 10 }}
      />
      
      {/* 🏗️ واجهات المستخدم العائمة فوق المشهد */}
      {/*<ChatModal />*/}
      <NavMenu />
      <Learn3DModal 
        doorId={activeModalId} 
        onClose={() => setActiveModalId(null)} 
      />

      {/* WebXR Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 5, 10], fov: 60 }}
        gl={{ antialias: true }}
      >
        <XR store={store}>
          <PlayerVRControls />
          <Skybox />
          <ambientLight intensity={0.3} />
          <directionalLight
            castShadow
            position={[10, 15, 10]}
            intensity={1}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <Environment preset="sunset" background={false} />

          <Physics gravity={[0, -9.81, 0]}>
            <GroundPlane/>

            <Player
              ref={playerRef}
              position={[20, 4, 20]}
              rotationSpeed={2}
              movementInput={movementInput}
              cameraRotation={cameraJoystickInput}
              sensitivity={sensitivity}
              onPositionChange={handlePositionChange}
            />

            {/* Models and Doors */}
            <GLBModel
              url="/models/env145.glb"
              position={[0, 0.01, 0]}
              scale={[1, 1.5, 1]}
              rotation={[0, Math.PI / 2, 0]}
              withPhysics
              collider="trimesh"
              playAnimation
            />

            <TriggerZone 
              id="ele1" 
              position={[10, 2, 6]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />
            <TriggerZone 
              id="ele2" 
              position={[27, 2, -65]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />
            <TriggerZone 
              id="ele3" 
              position={[-8, 2, -48]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />
            <TriggerZone 
              id="ele4" 
              position={[-25, 2, -25]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />
            <TriggerZone 
              id="ele5" 
              position={[-49, 2, -7]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />
            <TriggerZone 
              id="ele6" 
              position={[-76, 2, -1]} // موضوع قبل الباب الفعلي
              onTrigger={setActiveModalId} 
            />

          {/* // 🏗️ حساس مختبر أميرة
                <SimpleDoor
                  playerRef={playerRef}
                  url="/models/door.glb"
                  position={[14.5, 0, 7.5]}
                  scale={[1, 1, 1]}
                  redirectUrl="/scenes/room1"
                />
                <Signboard text="Amira's lab" position={[14.5, 8, 7]} scale={[6, 2, 0.1]} />
                
                // 🏗️ حساس المعمل الأول
                <SimpleDoor
                  playerRef={playerRef}
                  url="/models/door.glb"
                  rotation={[0, Math.PI / 2, 0]}
                  position={[-35.6, 0, 43.4]}
                  scale={[1, 1, 1]}
                  redirectUrl="/scenes/room2"
                />
                <Signboard
                  text="lab1"
                  rotation={[0, Math.PI / 2, 0]}
                  position={[-28.25, 7.4, 42]}
                  scale={[6, 2.2, 0.1]}
                />

                // 🏗️ حساس المعمل الثالث
                <SimpleDoor
                  playerRef={playerRef}
                  url="/models/door.glb"
                  position={[28.2, 0.01, 54.5]}
                  scale={[1, 1, 1]}
                  redirectUrl="/scenes/room3"
                />
                <Signboard text="lab3" rotation={[0, Math.PI, 0]} position={[28.3, 6.6, 54.5]} scale={[6, 2, 0.1]} />

                // 🏗️ حساس المعمل الرابع
                <SimpleDoor
                  playerRef={playerRef}
                  url="/models/door.glb"
                  rotation={[0, Math.PI / 2, 0]}
                  position={[-21, 0, -80]}
                  scale={[1, 1, 1]}
                  redirectUrl="/scenes/room4"
                />
                <Signboard
                  text="lab4"
                  rotation={[0, Math.PI / 2, 0]}
                  position={[-21.25, 6.8, -80]}
                  scale={[6, 2.2, 0.1]}
                />

                // 🏗️ حساس المعمل الخامس
                <SimpleDoor
                  playerRef={playerRef}
                  url="/models/door.glb"
                  position={[26.5, 0.09, -63.5]}
                  scale={[1, 1, 1]}
                  redirectUrl="/scenes/room5"
                />
                <Signboard
                  text="lab5"
                  rotation={[0, Math.PI, 0]}
                  position={[26.5, 6.7, -63.5]}
                  scale={[6, 2, 0.1]}
                />
          */}           

           {/* NPCs */}
            <NPCModel
              ref={(el: RapierRigidBody | null) => { npcRefs.current['npc1'] = el; }}
              url="/models/npc1.glb"
              position={[50, 0, -50]}
              scale={1}
              name="npc1"
              playerRef={playerRef}
              onDialogueOpen={setActiveNpc}
              setShowDialogue={setShowDialogue}
              path={[
                [30, 0, 20],
                [40, 0, 30],
                [40, 0, -30],
                [70, 0, -70],
                [50, 0, -50]
              ]}
            />
            <NPCModel
              ref={(el: RapierRigidBody | null) => { npcRefs.current['wpc3'] = el; }}
              url="/models/wpc3.glb"
              position={[-8, 0, 11]}
              scale={1}
              name="wpc3"
              playerRef={playerRef}
              onDialogueOpen={setActiveNpc}
              setShowDialogue={setShowDialogue}
              path={[
                [-9, 0, -30],
                [-8, 0, -50],
                [-8, 0, -70],
                [-10, 0, -50],
                [-8, 0, 11]
              ]}
            />
            <NPCModel
              ref={(el: RapierRigidBody | null) => { npcRefs.current['wpc2'] = el; }}
              url="/models/wpc2.glb"
              position={[30, 0, 11]}
              scale={1}
              name="wpc2"
              playerRef={playerRef}
              onDialogueOpen={setActiveNpc}
              setShowDialogue={setShowDialogue}
            />
          </Physics>
        </XR>
      </Canvas>
      {/* Dialogue UI */}
    </main>
  );
}