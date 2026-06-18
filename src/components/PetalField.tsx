import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Floating glassy jasmine petals, drifting slowly in 3D behind the post-hero
 * content. Renders into a fixed, pointer-events-none canvas that stays fully
 * transparent over the hero and fades in once the user scrolls past it.
 *
 * Perf notes: shared geometry, 6 meshes, dpr capped, frameloop="never" while
 * the hero is in view, 'low-power' GPU hint. This file is the ONLY module
 * importing three/@react-three/fiber so Vite splits it into a lazy chunk.
 */

// Five petals arranged like the Jasmyn logo: a pentagon around the viewport
// edges, each tip pointing outward from the center. They sway gently in place
// rather than tumbling, so the flower arrangement stays readable.
type PetalConfig = {
  base: [number, number, number]
  rotZ: number // base orientation — tip pointing outward
  scale: number
  color: string
  opacity: number
  phase: number
  speed: number
  amp: number
}

const DEG = Math.PI / 180
// Pentagon angles (top, upper-left, lower-left, lower-right, upper-right)
const ANGLES = [90, 162, 234, 306, 18]
const SHADES = ['#f0abfc', '#e879f9', '#f5d0fe', '#f0abfc', '#e879f9']

const PETALS: PetalConfig[] = ANGLES.map((deg, i) => ({
  base: [0, 0, -0.5 + (i % 3) * 0.5], // x/y come from the responsive stations
  rotZ: (deg - 90) * DEG, // geometry tip points +y at rotation 0
  scale: 1.0 + (i % 2) * 0.15,
  color: SHADES[i],
  opacity: 0.55,
  phase: i * 1.26,
  speed: 0.2 + (i % 3) * 0.05,
  amp: 0.18,
}))

// Extruded bezier teardrop with gentle cupping — built once, shared by all petals.
function makePetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.bezierCurveTo(0.45, 0.12, 0.55, 0.85, 0, 1.25)
  shape.bezierCurveTo(-0.55, 0.85, -0.45, 0.12, 0, 0)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 24,
  })

  // Cup the petal slightly so it catches light like a real petal.
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    pos.setZ(i, pos.getZ(i) + (y / 1.25) ** 2 * 0.22 + x * x * 0.18)
  }
  geo.computeVertexNormals()
  geo.center()
  return geo
}

// Image-based lighting from three's built-in RoomEnvironment (no network fetch).
function Env() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const rt = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = rt.texture
    return () => {
      scene.environment = null
      rt.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

function Petals() {
  const geometry = useMemo(makePetalGeometry, [])
  const materials = useMemo(
    () =>
      PETALS.map(
        (p) =>
          new THREE.MeshPhysicalMaterial({
            color: p.color,
            transparent: true,
            opacity: p.opacity,
            roughness: 0.25,
            metalness: 0,
            clearcoat: 1,
            clearcoatRoughness: 0.15,
            iridescence: 0.25,
            iridescenceIOR: 1.3,
            envMapIntensity: 1.2,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
      ),
    [],
  )

  useEffect(() => {
    return () => {
      geometry.dispose()
      materials.forEach((m) => m.dispose())
    }
  }, [geometry, materials])

  const group = useRef<THREE.Group>(null)
  const meshes = useRef<Array<THREE.Mesh | null>>([])

  // Pentagon stations computed from the actual visible viewport so the petals
  // hug the edges on every screen size (phones included), like the logo.
  const { viewport } = useThree()
  const stations = useMemo(() => {
    const rx = (viewport.width / 2) * 0.88
    const ry = (viewport.height / 2) * 0.8
    // Shrink petals on small viewports so they stay decorative, not dominant.
    const fit = Math.min(Math.max(Math.min(viewport.width, viewport.height) / 5, 0.45), 1)
    return ANGLES.map((deg, i) => ({
      x: rx * Math.cos(deg * DEG),
      y: ry * Math.sin(deg * DEG),
      scale: PETALS[i].scale * fit,
      amp: PETALS[i].amp * fit,
    }))
  }, [viewport.width, viewport.height])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    PETALS.forEach((p, i) => {
      const m = meshes.current[i]
      if (!m) return
      const st = stations[i]
      // Gentle breathing drift around the petal's pentagon station.
      m.position.x = st.x + Math.sin(t * p.speed + p.phase) * st.amp
      m.position.y = st.y + Math.cos(t * p.speed * 0.8 + p.phase) * st.amp * 0.7
      // Sway around the base outward orientation instead of tumbling.
      m.rotation.x = Math.sin(t * p.speed * 0.9 + p.phase) * 0.22
      m.rotation.y = Math.cos(t * p.speed * 0.7 + p.phase) * 0.28
      m.rotation.z = p.rotZ + Math.sin(t * p.speed + p.phase + 1) * 0.08
    })
    // Gentle whole-field parallax against the page scroll.
    if (group.current) group.current.position.y = window.scrollY * 0.0004
  })

  return (
    <group ref={group}>
      {PETALS.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshes.current[i] = el
          }}
          geometry={geometry}
          material={materials[i]}
          position={[stations[i].x, stations[i].y, p.base[2]]}
          scale={stations[i].scale}
        />
      ))}
    </group>
  )
}

export default function PetalField() {
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-700"
      style={{ opacity: pastHero ? 1 : 0 }}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={pastHero ? 'always' : 'never'}
        camera={{ position: [0, 0, 8], fov: 35 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <Env />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 5]} intensity={0.8} color="#fdf4ff" />
        <Petals />
      </Canvas>
    </div>
  )
}
