// The robot in its world. The physics runs in the simulator's thread, and this only draws where everything is.
import { IconFocusCentered } from '@tabler/icons-react'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import type { World } from '../shared/format.ts'
import type { Shape } from '../sim/robot.ts'
import type { Scene } from '../sim/worker.ts'
import { IconButton } from './kit.tsx'
import { onFrame } from './sim.ts'
import { note, useStore } from './store.ts'
import { useDark } from './theme.ts'

const look = (dark: boolean) =>
  dark
    ? {
        ground: '#0a0a0a',
        grid: '#363636',
        axis: '#5a5a5a',
        box: '#1c1c1c',
        edge: '#8a8a8a',
        line: '#f2f2f2',
        robotEdge: '#8f8f8f',
        motor: '#ff2b2b',
        sky: 1.5,
        sun: 2.6,
      }
    : {
        ground: '#e6e7e9',
        grid: '#c3c5c8',
        axis: '#9fa1a5',
        box: '#fafaf8',
        edge: '#7a7a7a',
        line: '#141414',
        robotEdge: '#3b3b3b',
        motor: '#d3151b',
        sky: 2.6,
        sun: 2.4,
      }

function geometry(s: Shape): THREE.BufferGeometry {
  const [a, b, c] = s.size
  if (s.type === 'box') return new THREE.BoxGeometry(2 * a, 2 * b, 2 * c)
  if (s.type === 'sphere') return new THREE.SphereGeometry(a, 32, 20)
  if (s.type === 'ellipsoid') return new THREE.SphereGeometry(1, 32, 20).scale(a, b, c)
  if (s.type === 'capsule') return new THREE.CapsuleGeometry(a, 2 * b, 12, 28).rotateX(Math.PI / 2)
  if (s.type === 'cylinder') return new THREE.CylinderGeometry(a, a, 2 * b, 40).rotateX(Math.PI / 2)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(s.vertices!, 3))
  g.setIndex(new THREE.BufferAttribute(s.faces!, 1))
  g.computeVertexNormals()
  return g
}

class View {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(32, 1, 0.01, 60)
  private controls: OrbitControls
  private bodies = new Map<string, THREE.Object3D>()
  private walls: THREE.Mesh<THREE.BufferGeometry, THREE.Material>[] = []
  private ray = new THREE.Raycaster()
  private names: string[] = []
  private root = new THREE.Vector3()
  private size = 0.5
  /** From the first body to the middle of the robot */
  private middle = new THREE.Vector3()
  private stale = true
  private colors: ReturnType<typeof look>
  private timer = 0
  private watch: ResizeObserver
  private sun = new THREE.DirectionalLight('#ffffff')

  constructor(canvas: HTMLCanvasElement, world: World, dark: boolean, small: boolean) {
    this.colors = look(dark)
    const { colors: c, scene, camera } = this
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio))
    camera.up.set(0, 0, 1)
    scene.background = new THREE.Color(c.ground)
    scene.fog = new THREE.Fog(c.ground, small ? 3 : 6, small ? 7 : 14)
    scene.add(new THREE.HemisphereLight('#ffffff', '#707070', c.sky))
    const back = new THREE.DirectionalLight('#ffffff', c.sun * 0.5)
    back.position.set(-3, 2, 2)
    this.sun.intensity = c.sun
    scene.add(back, this.sun, this.sun.target)
    if (!dark) {
      // On a light floor a shadow shows where the robot stands. On black nobody would see it.
      this.renderer.shadowMap.enabled = true
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(40, 40),
        new THREE.ShadowMaterial({ opacity: 0.22 }),
      )
      floor.receiveShadow = true
      scene.add(floor)
      this.sun.castShadow = true
      this.sun.shadow.mapSize.set(1024, 1024)
      this.sun.shadow.radius = 4
    }
    scene.add(this.grid(small ? 0.2 : 0.5, small ? 8 : 12))
    this.controls = new OrbitControls(camera, canvas)
    this.controls.maxPolarAngle = Math.PI / 2 - 0.03
    this.controls.enableDamping = false
    this.controls.addEventListener('change', () => (this.stale = true))
    this.build(world)
    this.watch = new ResizeObserver(() => this.resize())
    this.watch.observe(canvas.parentElement!)
    const loop = () => {
      this.timer = requestAnimationFrame(loop)
      if (!this.stale) return
      this.stale = false
      this.seeThrough()
      this.renderer.render(this.scene, this.camera)
    }
    loop()
  }
  /** A wall between the camera and the robot turns to glass. */
  private seeThrough() {
    const { position, matrixWorld } = this.camera
    const side = new THREE.Vector3().setFromMatrixColumn(matrixWorld, 0).multiplyScalar(this.size * 0.4)
    const hidden = new Set(
      [-1, 0, 1].flatMap((n) => {
        const way = this.controls.target.clone().addScaledVector(side, n).sub(position)
        this.ray.set(position, way.clone().normalize())
        this.ray.far = way.length()
        return this.ray.intersectObjects(this.walls, false).map((hit) => hit.object)
      }),
    )
    for (const wall of this.walls) {
      wall.material.opacity = hidden.has(wall) ? 0.12 : 1
      wall.material.depthWrite = !hidden.has(wall)
    }
  }
  private resize() {
    const box = this.renderer.domElement.parentElement!
    const [w, h] = [box.clientWidth, box.clientHeight]
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.stale = true
  }
  private solid(
    g: THREE.BufferGeometry,
    color: THREE.ColorRepresentation,
    edge: THREE.ColorRepresentation = this.colors.edge,
  ) {
    const group = new THREE.Group()
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.1 }))
    mesh.castShadow = true
    group.add(mesh)
    group.add(
      new THREE.LineSegments(new THREE.EdgesGeometry(g, 35), new THREE.LineBasicMaterial({ color: edge })),
    )
    return group
  }
  /** Lines on the floor, in pieces of one cell: some graphics drivers drop lines that end far behind the camera. */
  private grid(cell: number, reach: number) {
    const [points, tints]: [number[], number[]] = [[], []]
    const n = Math.round(reach / cell)
    const [line, axis] = [new THREE.Color(this.colors.grid), new THREE.Color(this.colors.axis)]
    for (let i = -n; i <= n; i++)
      for (let j = -n; j < n; j++) {
        points.push(
          i * cell,
          j * cell,
          0,
          i * cell,
          (j + 1) * cell,
          0,
          j * cell,
          i * cell,
          0,
          (j + 1) * cell,
          i * cell,
          0,
        )
        for (let k = 0; k < 4; k++) (i ? line : axis).toArray(tints, tints.length)
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(tints, 3))
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true }))
  }
  /** Walls, boxes and the line on the floor */
  private build(world: World) {
    world.boxes.forEach((b, i) => {
      const box = this.solid(new THREE.BoxGeometry(...b.size), this.colors.box)
      box.position.set(b.at[0], b.at[1], b.size[2] / 2)
      box.rotation.z = (b.turn * Math.PI) / 180
      this.scene.add(box)
      if (b.loose) this.bodies.set(`box_${i}`, box)
      else {
        const wall = box.children[0] as (typeof this.walls)[number]
        wall.material.transparent = true
        this.walls.push(wall)
      }
    })
    if (world.line.length > 1) {
      const [points, faces]: [number[], number[]] = [[], []]
      world.line.forEach(([x, y], i) => {
        const [ax, ay] = world.line[Math.max(0, i - 1)]
        const [bx, by] = world.line[Math.min(world.line.length - 1, i + 1)]
        const l = Math.hypot(bx - ax, by - ay) || 1
        const [nx, ny] = [(-(by - ay) / l) * 0.0125, ((bx - ax) / l) * 0.0125]
        points.push(x + nx, y + ny, 0.001, x - nx, y - ny, 0.001)
        if (i) faces.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i, 2 * i - 1, 2 * i + 1)
      })
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
      g.setIndex(faces)
      this.scene.add(
        new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: this.colors.line, side: THREE.DoubleSide })),
      )
    }
  }

  async load(data: Scene, visual?: string) {
    this.names = data.bodies
    for (const name of data.bodies)
      if (!this.bodies.has(name)) {
        const body = new THREE.Group()
        this.bodies.set(name, body)
        this.scene.add(body)
      }
    if (visual) {
      const file = await new GLTFLoader().loadAsync(visual)
      file.scene.traverse((o) => {
        o.castShadow = (o as THREE.Mesh).isMesh
        const m = (o as THREE.Mesh).material as THREE.Material | undefined
        if (m && 'color' in m && (m.name === 'edge' || m.name === 'motor_edge'))
          (m.color as THREE.Color).set(m.name === 'edge' ? this.colors.robotEdge : this.colors.motor)
      })
      for (const name of data.bodies) {
        const node = file.scene.getObjectByName(name)
        if (node) this.bodies.get(name)!.add(...node.children)
      }
    }
    for (const s of data.shapes) {
      const o = this.solid(
        geometry(s),
        new THREE.Color().setRGB(s.color[0], s.color[1], s.color[2], THREE.SRGBColorSpace),
      )
      o.position.fromArray(s.pos)
      o.quaternion.set(s.quat[1], s.quat[2], s.quat[3], s.quat[0])
      this.bodies.get(s.body)?.add(o)
    }
    this.pose(data.pose)
    const box = new THREE.Box3()
    for (const name of data.bodies)
      if (name !== 'world' && !name.startsWith('box_')) box.expandByObject(this.bodies.get(name)!)
    this.size = box.isEmpty() ? 0.5 : box.getSize(new THREE.Vector3()).length()
    const view = this.sun.shadow.camera
    ;[view.left, view.right, view.bottom, view.top, view.near, view.far] = [
      -this.size,
      this.size,
      -this.size,
      this.size,
      0.1,
      6 * this.size,
    ]
    view.updateProjectionMatrix()
    this.pose(data.pose)
    if (!box.isEmpty())
      box
        .getCenter(this.middle)
        .setX(this.middle.x - this.root.x)
        .setY(this.middle.y - this.root.y)
    this.center()
  }
  /** Where every body is: x y z, w x y z. The camera goes along with the robot. */
  pose(p: Float32Array) {
    this.names.forEach((name, i) => {
      const b = this.bodies.get(name)
      if (!b || !i) return
      b.position.set(p[7 * i], p[7 * i + 1], p[7 * i + 2])
      b.quaternion.set(p[7 * i + 4], p[7 * i + 5], p[7 * i + 6], p[7 * i + 3])
    })
    const root = this.bodies.get(this.names[1])
    if (root) {
      const step = new THREE.Vector3(root.position.x - this.root.x, root.position.y - this.root.y, 0)
      this.root.copy(root.position)
      this.camera.position.add(step)
      this.controls.target.add(step)
      this.sun.target.position.set(root.position.x, root.position.y, 0)
      this.sun.position.set(root.position.x + this.size, root.position.y - 1.2 * this.size, 2.4 * this.size)
    }
    this.controls.update()
    this.stale = true
  }
  center() {
    const d = this.size * 1.9
    const at = new THREE.Vector3(this.root.x + this.middle.x, this.root.y + this.middle.y, this.middle.z)
    this.controls.target.copy(at)
    this.camera.position.set(at.x + d * 0.72, at.y - d * 0.92, at.z + d * 0.42)
    this.controls.minDistance = this.size * 0.6
    this.controls.maxDistance = this.size * 9
    this.controls.update()
    this.stale = true
  }
  dispose() {
    cancelAnimationFrame(this.timer)
    this.watch.disconnect()
    this.controls.dispose()
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      for (const x of [m.material].flat()) x?.dispose()
    })
    this.renderer.dispose()
  }
}

export default function RobotView({ base, visual, world }: { base: string; visual?: string; world?: World }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<View>(null)
  const time = useRef<HTMLOutputElement>(null)
  const scene = useStore((s) => s.scene)
  const dark = useDark()
  useEffect(() => {
    if (!scene) return
    let v: View
    try {
      v = new View(
        canvas.current!,
        world ?? { id: 'open-floor', name: '', start: [0, 0, 0], boxes: [], line: [] },
        dark,
        !visual,
      )
    } catch {
      return note('This computer cannot draw in 3D. The simulator still works, without the picture.', {
        bad: true,
      })
    }
    view.current = v
    if (time.current) time.current.textContent = '0.0 s'
    const from = [scene.pose[7], scene.pose[8]]
    const hear = (f: { time: number; pose?: Float32Array }) => {
      if (!f.pose) return
      v.pose(f.pose)
      if (time.current)
        time.current.textContent = `${f.time.toFixed(1)} s   ${(Math.hypot(f.pose[7] - from[0], f.pose[8] - from[1]) * 100).toFixed(0)} cm from the start`
    }
    let gone = false
    v.load(scene, visual && base + visual).then(
      () => !gone && onFrame.add(hear),
      () => note('The 3D model of this robot could not be loaded.', { bad: true }),
    )
    return () => {
      gone = true
      onFrame.delete(hear)
      v.dispose()
      view.current = null
    }
  }, [scene, world, dark])
  return (
    <div className="robot">
      {/* A canvas cannot get a second WebGL context, so every new view gets a new canvas. */}
      <canvas
        key={`${dark}${scene ? sceneKey(scene) : ''}`}
        ref={canvas}
        aria-label="The robot in the simulator. Drag to look around, scroll to come closer."
      />
      <output ref={time} />
      <IconButton
        icon={IconFocusCentered}
        label="Look at the robot again"
        onClick={() => view.current?.center()}
      />
    </div>
  )
}
const keys = new WeakMap<Scene, number>()
let next = 0
function sceneKey(s: Scene) {
  if (!keys.has(s)) keys.set(s, ++next)
  return keys.get(s)
}
