import { Suspense, useMemo, useRef, useEffect, type MutableRefObject } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import Env from './Env'
import { FOCUS_POINTS, FRAMES_PER_NODE } from '../data/focusPoints'

useGLTF.preload(`${import.meta.env.BASE_URL}models/me.glb`)

// Focus anchors (`focus-*` empties in the glb), ordered to match timeline nodes; single source of truth in data/focusPoints.ts
const POINTS = FOCUS_POINTS as readonly string[]
const M = POINTS.length // timeline node count (= entries), derived dynamically
const RESUME_FRAMES = M * FRAMES_PER_NODE // frames for the highlights section (node k -> frame k * 50)
const WORKS_ENTRANCE = 50 // frames for the works section entrance (gallery sliding up over the viewport)
const FPS = 24 // shared timeline @24fps
const NODE_LINE = 0.3 // viewport reference line (30% from top) where an entry locks onto its node

// Procedural cinematic camera stops used automatically when the glb has no embedded CameraAction.
// Coordinates assume Sara's unit-height model scaled 2.0 at origin (feet y=-1.0, face y=+0.72, head y=+1.0).
interface CameraStop {
  pos: [number, number, number]
  target: [number, number, number]
  fov: number
  bokeh: number
  focusRange: number
}

const PROCEDURAL_STOPS: { hero: CameraStop; nodes: CameraStop[]; works: CameraStop } = {
  hero: {
    pos: [0.0, 0.16, 3.65],
    target: [0.0, 0.02, 0.0],
    fov: 34,
    bokeh: 0,
    focusRange: 2.2,
  },
  nodes: [
    // 01 — Graceful flattering bust portrait (gentle right offset frames Sara cleanly on the left third)
    {
      pos: [0.34, 0.58, 2.24],
      target: [0.22, 0.48, 0.0],
      fov: 32,
      bokeh: 0,
      focusRange: 2.4,
    },
    // 02 — Smooth continuation along the same arc showcasing silver floral lace & flowing golden hair
    {
      pos: [0.56, 0.34, 2.52],
      target: [0.24, 0.26, 0.0],
      fov: 32,
      bokeh: 0,
      focusRange: 1.8,
    },
    // 03 — Regal pull-back along the same arc revealing the full deep royal velvet ballgown
    {
      pos: [0.32, 0.14, 3.05],
      target: [0.20, 0.04, 0.0],
      fov: 33,
      bokeh: 0,
      focusRange: 1.8,
    },
  ],
  works: {
    pos: [-0.18, 0.22, 3.55],
    target: [0.0, 0.04, 0.0],
    fov: 34,
    bokeh: 0,
    focusRange: 1.8,
  },
}

// Vertical gradient background sphere wrapping the camera
function GradientBackground() {
  // Dreamy lavender-to-pearl gradient matching Sara's lilac ballgown & golden hair
  const top = '#5a467a'
  const bottom = '#e5d4ef'
  const steep = 1.35

  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color() },
      uBottom: { value: new THREE.Color() },
      uSteep: { value: 1 },
    }),
    []
  )
  uniforms.uTop.value.set(top)
  uniforms.uBottom.value.set(bottom)
  uniforms.uSteep.value = steep

  return (
    <mesh scale={100}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBottom;
          uniform float uSteep;
          varying vec3 vDir;
          void main() {
            // Stretch around the horizon (y=0) so narrow-FOV cameras still see the full gradient
            float t = clamp(vDir.y * uSteep * 0.5 + 0.5, 0.0, 1.0);
            gl_FragColor = vec4(mix(uBottom, uTop, t), 1.0);
          }
        `}
      />
    </mesh>
  )
}

// Scene lighting (HDRI environment + hemisphere + key/fill directional lights)
function Lights() {
  const c = {
    envIntensity: 0.9,
    hemiIntensity: 1.3,
    hemiSky: '#fff7fb',
    hemiGround: '#3b2e52',
    keyIntensity: 2.2,
    keyColor: '#ffe8d6',
    keyPos: [4, 7, 5] as [number, number, number],
    fillIntensity: 2.1,
    fillColor: '#d0beff',
    fillPos: [-5, 4, 2] as [number, number, number],
    rimIntensity: 1.4,
    rimColor: '#f4dcff',
    rimPos: [0, 4, -5] as [number, number, number],
  }

  return (
    <>
      <Env
        intensity={c.envIntensity}
        rotationX={0}
        rotationY={0}
        rotationZ={0}
        asBackground={false}
        bgIntensity={0.4}
        bgBlur={0}
      />
      <hemisphereLight args={[c.hemiSky, c.hemiGround, c.hemiIntensity]} />
      <directionalLight
        position={c.keyPos}
        intensity={c.keyIntensity}
        color={c.keyColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={c.fillPos} intensity={c.fillIntensity} color={c.fillColor} />
      <directionalLight position={c.rimPos} intensity={c.rimIntensity} color={c.rimColor} />
    </>
  )
}

// me.glb: character model + scroll-driven camera (embedded CameraAction if present, else procedural cinematic camera)
function CharacterStage({
  focusRef,
  frameRef,
  dofBokehRef,
  dofRangeRef,
}: {
  focusRef: MutableRefObject<THREE.Vector3>
  frameRef: MutableRefObject<number>
  dofBokehRef: MutableRefObject<number>
  dofRangeRef: MutableRefObject<number>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const posX = 0
  const posY = -0.95
  const posZ = 0
  const scale = 1.08
  // Hunyuan3D-2.1 GLB faces +Z natively; rotationY = 0 shows Sara's face & front first
  const rotationY = 0

  // mobilePullback: pulls mobile camera back along (focus -> camera) (1 = unchanged, 1.25 = 25% farther)
  // mobileTimelineShift: horizontal camera shift on mobile during the timeline (fraction of distance; >0 = left, 0 = off)
  const cam = {
    damping: 0.14,
    dwell: 0.12,
    parallax: 2.4,
    parallaxEase: 0.14,
    mobilePullback: 1.25,
    mobileTimelineShift: 0.1,
  }

  // Eye tracking disabled for this edition
  const eye = {
    enabled: false,
    gain: 3,
    maxYaw: 15,
    maxPitch: 8,
    invertX: false,
    invertY: false,
    smooth: 0.44,
    crossEye: 45,
    crossRadius: 0.25,
  }

  const get = useThree((s) => s.get)
  const { scene, animations } = useGLTF(`${import.meta.env.BASE_URL}models/me.glb`)

  // Clone the scene and collect optional embedded camera, focus anchors, and per-anchor DoF metadata
  const { model, eyes, points, startPoint, glbCam, focusNode, dof } = useMemo(() => {
    const clone = scene.clone(true)
    const eyes: any[] = []
    const pmap: Record<string, any> = {}
    let startPoint: any = null
    let glbCam: any = null
    let focusNode: any = null
    clone.traverse((o: any) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
        const mats = Array.isArray(o.material) ? o.material : [o.material]
        mats.forEach((m: any) => {
          if (m) {
            m.flatShading = false
            if (typeof m.roughness === 'number' && m.roughness < 0.35) {
              m.roughness = 0.45
            }
            m.needsUpdate = true
          }
        })
      }
      if (o.isCamera) glbCam = o
      if (o.name === 'focus-start' || o.name === 'focus-0') startPoint = o
      if (o.name === 'focus-works') focusNode = o
      if (POINTS.includes(o.name)) pmap[o.name] = o
      if (/eye/i.test(o.name)) {
        if (o.isMesh) {
          o.geometry.computeVertexNormals()
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          mats.forEach((m: any) => {
            m.flatShading = false
            m.needsUpdate = true
          })
        }
        eyes.push({ obj: o, base: o.quaternion.clone(), x: o.position.x })
      }
    })
    if (eyes.length > 1) {
      const xs = eyes.map((e) => e.x)
      const mid = (Math.min(...xs) + Math.max(...xs)) / 2
      eyes.forEach((e) => {
        e.sx = e.x < mid ? -1 : 1
      })
    } else {
      eyes.forEach((e) => (e.sx = 0))
    }
    const pts = POINTS.map((n) => pmap[n] || null)
    const works = focusNode || pts[pts.length - 1] || null
    const start = startPoint || pts[0] || null
    const ud = (o: any): any => o?.userData ?? {}
    const hasDofParams = [...pts, start, works].some((o) => ud(o).dofBokeh !== undefined)
    const effBokeh = (o: any): number => (ud(o).dofEnabled === false ? 0 : (ud(o).dofBokeh ?? 0))
    const effRange = (o: any): number => ud(o).dofFocusRange ?? 0
    return {
      model: clone,
      eyes,
      points: pts,
      startPoint: start,
      glbCam,
      focusNode: works,
      dof: {
        has: hasDofParams,
        bokeh: pts.map(effBokeh),
        range: pts.map(effRange),
        startBokeh: effBokeh(start),
        startRange: effRange(start),
        worksBokeh: effBokeh(works),
        worksRange: effRange(works),
      },
    }
  }, [scene])

  const hasEmbeddedCam = Boolean(glbCam && animations && animations.length > 0)

  const totalFrames = useMemo(() => {
    const clips: any[] = animations || []
    const camClip = clips.find((c: any) => c.name === 'CameraAction')
    const clip =
      camClip || (clips.length ? clips.reduce((a, b) => (b.duration > a.duration ? b : a)) : null)
    return clip ? Math.round(clip.duration * FPS) : RESUME_FRAMES + 2 * WORKS_ENTRANCE
  }, [animations])

  // Animation mixer (active when glb includes clips)
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model])
  const actions = useRef<any[]>([])
  useEffect(() => {
    if (!animations || animations.length === 0) return
    mixer.stopAllAction()
    actions.current = animations.map((clip) => {
      const a = mixer.clipAction(clip)
      a.play()
      a.paused = true
      return { action: a, duration: clip.duration }
    })
    return () => {
      mixer.stopAllAction()
      actions.current = []
    }
  }, [mixer, animations])

  // Smooth centripetal Catmull-Rom splines for cinematic, kink-free procedural camera glides
  const { posCurve, tgtCurve, stopFovs } = useMemo(() => {
    const allStops = [PROCEDURAL_STOPS.hero, ...PROCEDURAL_STOPS.nodes, PROCEDURAL_STOPS.works]
    return {
      posCurve: new THREE.CatmullRomCurve3(
        allStops.map((st) => new THREE.Vector3(...st.pos)),
        false,
        'centripetal',
        0.5
      ),
      tgtCurve: new THREE.CatmullRomCurve3(
        allStops.map((st) => new THREE.Vector3(...st.target)),
        false,
        'centripetal',
        0.5
      ),
      stopFovs: allStops.map((st) => st.fov),
    }
  }, [])

  // Window-level pointer input (smouse is the smoothed value)
  const mouse = useRef({ x: 0, y: 0 })
  const smouse = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const isMobile = useRef(
    typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)').matches === true || window.innerWidth <= 640)
  )

  const anchorEls = useRef<any>(null)
  const galleryEl = useRef<any>(null)

  const frameSmooth = useRef(0)
  const posA = useRef(new THREE.Vector3())
  const posB = useRef(new THREE.Vector3())
  const procPos = useRef(new THREE.Vector3())
  const procTarget = useRef(new THREE.Vector3())
  const lookMat = useRef(new THREE.Matrix4())
  const upVec = useRef(new THREE.Vector3(0, 1, 0))

  const tmpEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const tmpQuat = useRef(new THREE.Quaternion())
  const desiredQuat = useRef(new THREE.Quaternion())
  const tmpVec = useRef(new THREE.Vector3())

  const camPos = useRef(new THREE.Vector3())
  const camQuat = useRef(new THREE.Quaternion())
  const camScl = useRef(new THREE.Vector3())
  const paraEuler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const paraQuat = useRef(new THREE.Quaternion())

  useFrame((state, dt) => {
    const a = 1 - Math.pow(cam.damping, dt)

    // Subtle idle float & graceful micro-turn so Sara feels alive in procedural mode
    if (groupRef.current && !hasEmbeddedCam) {
      const t = state.clock.elapsedTime
      groupRef.current.position.y = posY + Math.sin(t * 1.1) * 0.018
      groupRef.current.rotation.y = (rotationY * Math.PI) / 180 + Math.sin(t * 0.45) * 0.06
    }

    // 1) Compute continuous timeline index s from anchor DOM positions: -1 (hero) -> 0..M-1 (nodes)
    if (!anchorEls.current) {
      anchorEls.current = POINTS.map((n) => document.querySelector(`[data-point="${n}"]`))
    }
    const els = anchorEls.current
    const d = THREE.MathUtils.clamp(cam.dwell, 0, 0.49)
    const dwell = (t: number) => {
      if (d <= 0) return t
      if (t < d) return 0
      if (t > 1 - d) return 1
      return THREE.MathUtils.smoothstep((t - d) / (1 - 2 * d), 0, 1)
    }
    let sTarget = THREE.MathUtils.clamp(frameSmooth.current / FRAMES_PER_NODE - 1, -1, M - 1)
    if (els && els.length === M && els.every(Boolean)) {
      const refLine = window.scrollY + window.innerHeight * NODE_LINE
      const tops = els.map((el: any) => el.getBoundingClientRect().top + window.scrollY)
      if (refLine <= tops[0]) {
        const heroScroll = Math.max(1, tops[0] - window.innerHeight * NODE_LINE)
        sTarget = -1 + dwell(THREE.MathUtils.clamp(window.scrollY / heroScroll, 0, 1))
      } else if (refLine >= tops[M - 1]) {
        sTarget = M - 1
      } else {
        for (let i = 0; i < M - 1; i++) {
          if (refLine <= tops[i + 1]) {
            const t = (refLine - tops[i]) / Math.max(1, tops[i + 1] - tops[i])
            sTarget = i + dwell(t)
            break
          }
        }
      }
    }

    // 2) Unified target frame across highlights and works gallery
    let frameTarget = THREE.MathUtils.clamp((sTarget + 1) * FRAMES_PER_NODE, 0, RESUME_FRAMES)
    let inWorks = false
    let worksBlend = 0
    if (!galleryEl.current) galleryEl.current = document.querySelector('.wk-gallery')
    if (galleryEl.current) {
      const ih = window.innerHeight
      const rectTop = galleryEl.current.getBoundingClientRect().top
      const range = Math.max(0, galleryEl.current.offsetHeight - ih)
      if (rectTop < ih) {
        inWorks = true
        const entranceEnd = Math.min(RESUME_FRAMES + WORKS_ENTRANCE, totalFrames)
        if (rectTop > 0) {
          const pA = THREE.MathUtils.clamp(1 - rectTop / ih, 0, 1)
          worksBlend = pA
          frameTarget = RESUME_FRAMES + (entranceEnd - RESUME_FRAMES) * pA
        } else {
          worksBlend = 1
          const scrolled = THREE.MathUtils.clamp(-rectTop, 0, range)
          const pB = THREE.MathUtils.clamp(scrolled / Math.max(1, window.innerWidth), 0, 1)
          frameTarget = entranceEnd + (totalFrames - entranceEnd) * pB
        }
      }
    }

    const smoothOff = THREE.MathUtils.smoothstep(
      frameTarget,
      RESUME_FRAMES,
      RESUME_FRAMES + WORKS_ENTRANCE
    )
    const aEff = THREE.MathUtils.lerp(a, 1, smoothOff)
    frameSmooth.current += (frameTarget - frameSmooth.current) * aEff
    const frame = frameSmooth.current

    if (actions.current.length) {
      const t = frame / FPS
      for (const { action: act, duration } of actions.current) {
        act.time = Math.min(t, duration)
      }
      mixer.update(0)
    }
    if (frameRef) frameRef.current = frame

    const s = THREE.MathUtils.clamp(frame / FRAMES_PER_NODE - 1, -1, M - 1)
    const camera: any = get().camera

    // Smooth pointer parallax input
    const me = 1 - Math.pow(cam.parallaxEase, dt)
    smouse.current.x += (mouse.current.x - smouse.current.x) * me
    smouse.current.y += (mouse.current.y - smouse.current.y) * me
    const ax = THREE.MathUtils.degToRad(cam.parallax)
    paraEuler.current.set(-smouse.current.y * ax, -smouse.current.x * ax, 0)
    paraQuat.current.setFromEuler(paraEuler.current)

    if (hasEmbeddedCam && camera.isPerspectiveCamera) {
      // Embedded CameraAction mode
      if (focusRef) {
        if (inWorks && focusNode) {
          focusNode.getWorldPosition(focusRef.current)
        } else if (s < 0 && startPoint && points[0]) {
          startPoint.getWorldPosition(posA.current)
          points[0].getWorldPosition(posB.current)
          focusRef.current.lerpVectors(posA.current, posB.current, THREE.MathUtils.clamp(s + 1, 0, 1))
        } else {
          const sc = THREE.MathUtils.clamp(s, 0, M - 1)
          const iA = Math.floor(sc)
          const iB = Math.min(iA + 1, M - 1)
          const f = sc - iA
          if (points[iA] && points[iB]) {
            points[iA].getWorldPosition(posA.current)
            points[iB].getWorldPosition(posB.current)
            focusRef.current.lerpVectors(posA.current, posB.current, f)
          }
        }
      }

      if (dofBokehRef && dofRangeRef) {
        if (!dof.has) {
          dofBokehRef.current = -1
        } else {
          const sample = (arr: number[], sv: number, wv: number): number => {
            if (inWorks) return wv
            if (s < 0)
              return THREE.MathUtils.lerp(sv, arr[0] ?? sv, THREE.MathUtils.clamp(s + 1, 0, 1))
            const sc = THREE.MathUtils.clamp(s, 0, M - 1)
            const iA = Math.floor(sc)
            const iB = Math.min(iA + 1, M - 1)
            return THREE.MathUtils.lerp(arr[iA] ?? 0, arr[iB] ?? 0, sc - iA)
          }
          dofBokehRef.current = sample(dof.bokeh, dof.startBokeh, dof.worksBokeh)
          dofRangeRef.current = sample(dof.range, dof.startRange, dof.worksRange) * scale
        }
      }

      glbCam.updateWorldMatrix(true, false)
      glbCam.matrixWorld.decompose(camPos.current, camQuat.current, camScl.current)
      tmpVec.current.copy(camPos.current).sub(focusRef.current).applyQuaternion(paraQuat.current)
      if (isMobile.current) tmpVec.current.multiplyScalar(cam.mobilePullback)
      tmpVec.current.add(focusRef.current)
      camera.position.copy(tmpVec.current)
      camera.quaternion.multiplyQuaternions(paraQuat.current, camQuat.current)
      if (isMobile.current && cam.mobileTimelineShift !== 0) {
        const tlWeight = THREE.MathUtils.smoothstep(s, -0.8, 0.3) * (1 - smoothOff)
        if (tlWeight > 0) {
          const dist = camera.position.distanceTo(focusRef.current)
          camera.translateX(-dist * cam.mobileTimelineShift * tlWeight)
        }
      }
      if (camera.fov !== glbCam.fov) {
        camera.fov = glbCam.fov
        camera.updateProjectionMatrix()
      }
    } else if (camera.isPerspectiveCamera) {
      // Procedural cinematic spline camera mode (silky C2-continuous glide along one graceful arc)
      const numSegs = stopFovs.length - 1
      let segPos: number
      if (inWorks) {
        segPos = numSegs - 1 + THREE.MathUtils.smoothstep(worksBlend, 0, 1)
      } else {
        segPos = THREE.MathUtils.clamp(s + 1, 0, numSegs - 1)
      }

      const u = THREE.MathUtils.clamp(segPos / numSegs, 0, 1)
      posCurve.getPoint(u, procPos.current)
      tgtCurve.getPoint(u, procTarget.current)

      // Subtle, serene breathing sway inside the works gallery (never jarring)
      if (inWorks && worksBlend > 0.5) {
        const worksFrac = THREE.MathUtils.clamp(
          (frame - RESUME_FRAMES) / Math.max(1, totalFrames - RESUME_FRAMES),
          0,
          1
        )
        const sway =
          Math.sin(worksFrac * Math.PI) * 0.18 * THREE.MathUtils.smoothstep(worksBlend, 0.5, 1)
        const r = Math.hypot(procPos.current.x, procPos.current.z)
        const baseA = Math.atan2(procPos.current.x, procPos.current.z)
        procPos.current.x = Math.sin(baseA + sway) * r
        procPos.current.z = Math.cos(baseA + sway) * r
      }

      // Apply mobile centering & pullback
      if (isMobile.current) {
        procTarget.current.x *= 0.25
        tmpVec.current.copy(procPos.current).sub(procTarget.current).multiplyScalar(cam.mobilePullback)
        procPos.current.copy(procTarget.current).add(tmpVec.current)
      }

      // Apply pointer parallax around the focus target
      tmpVec.current.copy(procPos.current).sub(procTarget.current).applyQuaternion(paraQuat.current)
      camera.position.copy(procTarget.current).add(tmpVec.current)
      lookMat.current.lookAt(camera.position, procTarget.current, upVec.current)
      camera.quaternion.setFromRotationMatrix(lookMat.current)

      const fIdx = Math.min(Math.floor(segPos), numSegs - 1)
      const fFrac = segPos - fIdx
      const targetFov = THREE.MathUtils.lerp(stopFovs[fIdx], stopFovs[fIdx + 1], fFrac)
      if (Math.abs(camera.fov - targetFov) > 0.01) {
        camera.fov = targetFov
        camera.updateProjectionMatrix()
      }

      if (focusRef) focusRef.current.copy(procTarget.current)
      if (dofBokehRef && dofRangeRef) {
        dofBokehRef.current = 0
        dofRangeRef.current = 2.0
      }
    }

    // Optional eye-follows-cursor (disabled via eye.enabled = false)
    if (!eye.enabled || eyes.length === 0 || isMobile.current) return
    const sx = eye.invertX ? -1 : 1
    const sy = eye.invertY ? -1 : 1
    let axEye = 0
    let ayEye = 0
    for (const e of eyes) {
      e.obj.getWorldPosition(tmpVec.current).project(camera)
      axEye += tmpVec.current.x
      ayEye += tmpVec.current.y
    }
    axEye /= eyes.length
    ayEye /= eyes.length
    const mx = mouse.current.x - axEye
    const my = mouse.current.y - ayEye
    const yawBase = sx * mx * THREE.MathUtils.degToRad(eye.maxYaw) * eye.gain
    const pitch = sy * -my * THREE.MathUtils.degToRad(eye.maxPitch) * eye.gain
    const dist = Math.hypot(mx, my)
    const convWeight = THREE.MathUtils.clamp(1 - dist / eye.crossRadius, 0, 1)
    const convRad = THREE.MathUtils.degToRad(eye.crossEye) * convWeight
    for (const e of eyes) {
      const yaw = yawBase - e.sx * convRad
      tmpEuler.current.set(pitch, yaw, 0)
      tmpQuat.current.setFromEuler(tmpEuler.current)
      desiredQuat.current.copy(tmpQuat.current).multiply(e.base)
      e.obj.quaternion.slerp(desiredQuat.current, eye.smooth)
    }
  })

  return (
    <group
      ref={groupRef}
      position={[posX, posY, posZ]}
      rotation={[0, (rotationY * Math.PI) / 180, 0]}
      scale={scale}
    >
      <primitive object={model} />
    </group>
  )
}

// Root 3D scene component
export default function Scene() {
  const focusRef = useRef(new THREE.Vector3(0, 0.2, 0))
  const frameRef = useRef(0)
  const dofBokehRef = useRef(-1)
  const dofRangeRef = useRef(1.2)
  return (
    <>
      <GradientBackground />

      <Suspense fallback={null}>
        <Lights />
        <CharacterStage
          focusRef={focusRef}
          frameRef={frameRef}
          dofBokehRef={dofBokehRef}
          dofRangeRef={dofRangeRef}
        />
      </Suspense>

      {/* Direct native WebGL2 MSAA rendering avoids postprocessing EffectComposer glBlitFramebuffer scroll flicker */}
    </>
  )
}
