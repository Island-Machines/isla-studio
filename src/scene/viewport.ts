import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { decode, skeleton, projectOrientation, twinPose, framing, housingOutline } from './rig'
import type { Rig, Theme, Settings, Pose, Feedback, Layer, SceneItem } from '../model'

export type CameraName = 'Perspective' | 'Front' | 'Left' | 'Right' | 'Back' | 'Top'
export interface Style {
  theme: Theme
  resolution: Settings['resolution']
  shadows: boolean
  layer: Layer
  selected: string | null
  twin: boolean
  grid: boolean
}
export type Viewport = ReturnType<typeof createViewport>
export type CameraState = { target: number[]; offset: number[] }
function gridLines(size: number, black: boolean) {
  const positions: number[] = [],
    colors: number[] = []
  const step = size / 4
  const tint = new T.Color(black ? 0x424242 : 0xb9b9b9)
  const fade = new T.Color(black ? 0x050505 : 0xf4f4f4)
  for (let i = -14; i <= 14; i++) {
    for (let j = -14; j < 14; j++) {
      for (let k = 0; k <= 1; k++) {
        const factor = Math.min(1, Math.max(0, (Math.hypot(i, j + k) - 1) / 10))
        const col = tint.clone().lerp(fade, factor)
        positions.push(i * step, (j + k) * step, 0)
        colors.push(col.r, col.g, col.b)
      }
    }
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geom.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const material = new T.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: black ? 0.52 : 0.57,
    depthWrite: false,
  })
  const a = new T.LineSegments(geom, material)
  const b = a.clone()
  b.rotation.z = Math.PI / 2
  const result = new T.Group()
  result.add(a, b)
  return result
}
function shadow(size: number) {
  const brush = document.createElement('canvas')
  brush.width = brush.height = 128
  const ctx = brush.getContext('2d')!
  const grad = ctx.createRadialGradient(64, 64, 1, 64, 64, 63)
  grad.addColorStop(0, 'rgba(20,20,20,.40)')
  grad.addColorStop(0.5, 'rgba(20,20,20,.16)')
  grad.addColorStop(1, 'rgba(20,20,20,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  return new T.Mesh(
    new T.PlaneGeometry(0.8 * size, 0.52 * size),
    new T.MeshBasicMaterial({ transparent: true, map: new T.CanvasTexture(brush), depthWrite: false }),
  )
}
const finish: Record<string, number> = {
  component_white: 0xe2e2e2,
  component_metal: 0xa9a9a9,
  component_black: 0x2f2f2f,
  carbon_fiber_dark_gray: 0x3f3f3f,
  visor_screen_tinted_black: 0x141414,
  eye_led: 0xffffff,
}
function graphics(canvas: HTMLCanvasElement, quality: string) {
  if (quality === 'compatibility') return null
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: quality !== 'economy',
    powerPreference: 'default',
    preserveDrawingBuffer: false,
  })
  if (!gl) return null
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: quality !== 'economy' })
  renderer.setClearColor(0, 0)
  return renderer
}

export function createViewport(
  canvas: HTMLCanvasElement,
  rig: Rig,
  raw: ArrayBuffer,
  style: Style,
  poster = false,
) {
  const stage = new T.Scene()
  const robot = skeleton(rig)
  stage.add(robot.root)
  const scenery = new T.Group()
  stage.add(scenery)
  let previousScenery = '[]'
  const helpers: { body: T.Mesh; edge: T.LineSegments; material: T.MeshStandardMaterial }[] = []
  function setScenery(props: SceneItem[]) {
    const key = JSON.stringify(props)
    if (key === previousScenery) return
    previousScenery = key
    for (const { body, edge, material } of helpers) {
      body.geometry.dispose()
      edge.geometry.dispose()
      material.dispose()
      if (!Array.isArray(edge.material)) edge.material.dispose()
    }
    helpers.length = 0
    scenery.clear()
    for (const p of props) {
      const [a, b, c] = p.size
      const geometry =
        p.kind === 'box'
          ? new T.BoxGeometry(2 * a, 2 * b, 2 * c)
          : p.kind === 'cylinder'
            ? new T.CylinderGeometry(a, a, 2 * b, 28).rotateX(Math.PI / 2)
            : p.kind === 'capsule'
              ? new T.CapsuleGeometry(a, 2 * b, 6, 20).rotateX(Math.PI / 2)
              : new T.SphereGeometry(1, 18, 12).scale(
                  a,
                  p.kind === 'sphere' ? a : b,
                  p.kind === 'sphere' ? a : c,
                )
      const [r, g, blue, alpha] = p.rgba
      const color = new T.Color().setRGB(r, g, blue, T.SRGBColorSpace)
      const material = new T.MeshStandardMaterial({
        color,
        roughness: 0.75,
        transparent: alpha < 1,
        opacity: alpha,
      })
      const body = new T.Mesh(geometry, material)
      const [w, x, y, z] = p.rotation
      body.position.fromArray(p.position)
      body.quaternion.set(x, y, z, w).normalize()
      const edge = new T.LineSegments(
        new T.EdgesGeometry(geometry, 1),
        new T.LineBasicMaterial({ color, transparent: true, opacity: 0.3 }),
      )
      edge.visible = black
      body.add(edge)
      scenery.add(body)
      helpers.push({ body, edge, material })
    }
  }
  const camera = new T.PerspectiveCamera(27, 1, 0.01, 50)
  camera.up.set(0, 0, 1)
  const renderer = graphics(canvas, style.resolution)
  const cpu = renderer ? null : canvas.getContext('2d')
  if (!renderer && !cpu) throw Error('No available drawing context')
  const light = new T.HemisphereLight(0xffffff, 0xa8a8a8, 1.62)
  light.position.set(0, 0, 1)
  stage.add(light)
  const key = new T.DirectionalLight(0xfffaf4, 2.25)
  key.position.set(-2, -2.4, 3)
  stage.add(key)
  const rim = new T.DirectionalLight(0xffffff, 1.68)
  rim.position.set(2, 1, 2)
  stage.add(rim)
  const black = style.theme === 'futuristic'
  const { height, width, size, center: focus } = framing(rig, poster)
  const grid = gridLines(size, black)
  const shade = shadow(size)
  grid.position.set(focus.x, focus.y, 0)
  stage.add(grid, shade)

  const home = new T.Vector3(...rig.origin)
  // The camera walks along with the robot. The grid jumps by whole squares, so the floor seems to stay put.
  const place = new T.Vector3(...rig.origin)
  const controls = new OrbitControls(camera, canvas)
  controls.enabled = !poster
  controls.target.copy(focus)
  controls.minDistance = size * 0.42
  controls.maxDistance = size * 16
  controls.zoomSpeed = 0.85
  controls.maxPolarAngle = Math.PI * 0.95
  controls.screenSpacePanning = true
  controls.enableDamping = false
  const ray = new T.Raycaster()
  const materials = new Map<string, T.MeshStandardMaterial>()
  function paint(key: string, color: number, metal = 0.22, lit = 0) {
    if (!materials.has(key)) {
      materials.set(
        key,
        new T.MeshStandardMaterial({
          color,
          metalness: metal,
          roughness: 0.48,
          emissive: lit,
          side: T.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: 1,
          polygonOffsetUnits: 1,
        }),
      )
    }
    return materials.get(key)!
  }
  const wires = {
    plain: new T.LineBasicMaterial({ color: 0xe0e0e0, transparent: true, opacity: 0.72 }),
    motor: new T.LineBasicMaterial({
      color: 0xff2626,
      transparent: true,
      opacity: 0.78,
      depthTest: true,
      depthWrite: false,
    }),
    detail: new T.LineBasicMaterial({ color: 0x6a6a6a, transparent: true, opacity: 0.7 }),
    highlight: new T.LineBasicMaterial({
      color: black ? 0xffffff : 0xd81818,
      depthTest: true,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    }),
    dim: new T.LineBasicMaterial({ color: black ? 0x686868 : 0x9a9a9a, transparent: true, opacity: 0.33 }),
    active: new T.LineBasicMaterial({
      color: black ? 0xf7f7f7 : 0x2f6b28,
      transparent: true,
      opacity: black ? 0.75 : 0.7,
      depthWrite: false,
    }),
    warn: new T.LineBasicMaterial({
      color: black ? 0xff2424 : 0xc93c0e,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
    }),
  }
  // Give X-ray motor contours their own depth pass so fasteners inside the
  // stator cannot turn the housing into a solid block of red at laptop sizes.
  const occluder = new T.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: true,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  })
  if (renderer) renderer.autoClear = false
  const rims: ((projection: T.Matrix4) => void)[] = []
  const projection = new T.Matrix4()
  const byMotor = new Map<string, T.Mesh>()
  const parts = decode(rig, raw).map(({ p, geo, edges }) => {
    const material = p.material
    const eye = material === 'eye_led'
    const motor = p.motor !== null
    const base = black
      ? paint(
          eye ? 'led' : motor ? 'motor' : material,
          eye ? 0xffffff : motor ? 0x2a0202 : material === 'component_white' ? 0x212121 : 0x0d0d0d,
          0.25,
          eye ? 0xffffff : 0,
        )
      : paint(
          material,
          finish[material] ?? 0xc9c9c9,
          material === 'component_metal' ? 0.52 : 0.2,
          eye ? 0xffffff : 0,
        )
    const surface = new T.Mesh(geo, base)
    robot.attach(surface, p.link)
    const lines = new T.LineSegments(edges, wires.plain)
    if (p.shell?.length && p.shell.length >= 3) {
      const update = housingOutline(edges, p.shell)
      const clip = new T.Matrix4()
      lines.frustumCulled = false
      rims.push((vp) => {
        if (lines.visible || cpu) update(clip.multiplyMatrices(vp, lines.matrixWorld))
      })
    }
    lines.renderOrder = motor ? 3 : 2
    if (motor) {
      const shield = new T.Mesh(geo, occluder)
      shield.layers.set(1)
      lines.layers.set(1)
      surface.add(shield)
    }
    surface.add(lines)
    if (motor) byMotor.set(p.motor!, surface)
    surface.userData.joint = p.motor ?? rig.joints[p.link]?.name
    return { surface, lines, p, base, motor }
  })
  const clickable = parts.map((v) => v.surface)
  let live: ReturnType<typeof twinPose> | null = null
  let selectedHover: string | null = null
  function colors() {
    grid.visible = style.grid && !poster
    shade.visible = !black && style.shadows
    for (const { surface, lines, p, base, motor } of parts) {
      const s = live?.signals.get(p.motor ?? '')
      const highlight = (style.selected || selectedHover) === (p.motor ?? '-')
      const fault = s?.fault
      // Unmeasured parents affect world position, never a child's own connectivity.
      const offline = style.twin && motor && s?.online === false
      const online = style.twin && motor && s?.online === true
      const unknown = style.twin && (motor ? s?.online == null : live?.unknown[p.link])
      const motors = style.layer === 'Motors'
      const wire = style.layer === 'Wireframe'
      surface.material = fault
        ? paint('fault', black ? 0x861313 : 0xf78850, 0.25, black ? 0x6e0606 : 0x3d0800)
        : offline
          ? paint('offline', black ? 0x101010 : 0xb5b5b5)
          : unknown
            ? paint('unknown', black ? 0x202020 : 0xc6c6c6)
            : highlight
              ? paint('selected', black ? 0x652121 : 0xe03030, 0.24, black ? 0x380505 : 0x500505)
              : motors && motor && !black
                ? paint('motorLayer', 0xd84a4a)
                : base
      lines.visible = Boolean(
        (p.lines || p.shell?.length) && (black || online || highlight || wire || fault || (motors && motor)),
      )
      lines.material = fault
        ? wires.warn
        : offline
          ? wires.dim
          : online
            ? wires.active
            : highlight
              ? wires.highlight
              : unknown
                ? black
                  ? wires.plain
                  : wires.detail
                : black
                  ? motor
                    ? wires.motor
                    : wires.plain
                  : wires.detail
      lines.renderOrder = highlight ? 5 : motor ? 4 : 2
    }
  }
  colors()
  let w = 0,
    h = 0,
    dist = 0,
    request = 0,
    disposed = false,
    drag = false
  let lastPaint = 0
  let onOverlay: () => void = () => {}
  function draw() {
    request = 0
    if (!w || !h || disposed) return
    lastPaint = performance.now()
    camera.updateMatrixWorld()
    stage.updateMatrixWorld(true)
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    for (const update of rims) update(projection)
    if (renderer) {
      renderer.clear()
      renderer.render(stage, camera)
      if (black || style.layer !== 'Assembly' || style.selected || selectedHover || live) {
        renderer.clearDepth()
        camera.layers.set(1)
        renderer.render(stage, camera)
        camera.layers.set(0)
      }
    } else software()
    onOverlay()
  }
  function redraw() {
    if (!request && !disposed)
      request = requestAnimationFrame(function animate(t) {
        if (disposed) return
        if (cpu && t - lastPaint < 75) {
          request = requestAnimationFrame(animate)
          return
        }
        draw()
      })
  }
  const matrix = new T.Matrix4()
  // A canvas path renderer keeps CAD inspection usable when WebGL2 is unavailable.
  function software() {
    if (!cpu) return
    const ctx = cpu
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const drawLines = (item: T.LineSegments, stroke: string, opacity: number) => {
      const points = item.geometry.getAttribute('position')
      if (!points) return
      const a = points.array
      const m = matrix.multiplyMatrices(projection, item.matrixWorld).elements
      ctx.beginPath()
      ctx.strokeStyle = stroke
      ctx.lineWidth = 0.86
      ctx.globalAlpha = opacity
      const end = Math.min(a.length, item.geometry.drawRange.count * 3)
      for (let i = 0; i < end; i += 6) {
        const x = a[i],
          y = a[i + 1],
          z = a[i + 2],
          x2 = a[i + 3],
          y2 = a[i + 4],
          z2 = a[i + 5]
        const d = x * m[3] + y * m[7] + z * m[11] + m[15],
          d2 = x2 * m[3] + y2 * m[7] + z2 * m[11] + m[15]
        // Discard segments crossing the near plane before perspective division.
        if (d < camera.near || d2 < camera.near) continue
        ctx.moveTo(
          (1 + (x * m[0] + y * m[4] + z * m[8] + m[12]) / d) * w * 0.5,
          (1 - (x * m[1] + y * m[5] + z * m[9] + m[13]) / d) * h * 0.5,
        )
        ctx.lineTo(
          (1 + (x2 * m[0] + y2 * m[4] + z2 * m[8] + m[12]) / d2) * w * 0.5,
          (1 - (x2 * m[1] + y2 * m[5] + z2 * m[9] + m[13]) / d2) * h * 0.5,
        )
      }
      ctx.stroke()
    }
    if (grid.visible)
      for (const g of grid.children) drawLines(g as T.LineSegments, black ? '#484848' : '#bcbcbc', 0.4)
    for (const { edge, material } of helpers)
      drawLines(edge, '#' + material.color.getHexString(), material.opacity)
    const ordered = [...parts].sort((a, b) => a.lines.renderOrder - b.lines.renderOrder)
    for (const { lines, motor, p } of ordered) {
      const chosen = p.motor && (p.motor === style.selected || p.motor === selectedHover)
      const col =
        style.twin && motor && lines.material === wires.plain
          ? '#909090'
          : style.twin && motor && lines.material === wires.detail
            ? '#757575'
            : lines.material === wires.warn
              ? black
                ? '#ff2b2b'
                : '#bd3b00'
              : lines.material === wires.active
                ? black
                  ? '#f2f2f2'
                  : '#2f6b28'
                : lines.material === wires.dim
                  ? black
                    ? '#676767'
                    : '#909090'
                  : chosen
                    ? black
                      ? 'white'
                      : '#d81818'
                    : motor
                      ? black
                        ? '#ff2b2b'
                        : '#b03030'
                      : black
                        ? '#b4b4b4'
                        : '#4a4a4a'
      drawLines(lines, col, lines.material === wires.dim ? 0.14 : chosen ? 0.95 : motor ? 0.52 : 0.48)
    }
    ctx.globalAlpha = 1
  }
  function resize() {
    const box = canvas.getBoundingClientRect()
    w = poster ? 720 : Math.round(box.width)
    h = poster ? 640 : Math.round(box.height)
    if (!w || !h) return
    const dpr = poster
      ? 1
      : Math.min(
          devicePixelRatio,
          { economy: 1, balanced: 1.45, high: 2, compatibility: 1 }[style.resolution],
        )
    if (renderer) {
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
    } else {
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    camera.aspect = w / h
    const fill = poster
      ? 0.9
      : h < 320
        ? 0.49
        : h < 400
          ? 0.56
          : h < 495
            ? 0.605
            : h < 610
              ? 0.644
              : h < 700
                ? 0.65
                : 0.683
    const newD =
      Math.max(height / fill, width / (camera.aspect * 0.7)) /
      (2 * Math.tan(T.MathUtils.degToRad(camera.fov / 2)))
    if (dist > 0)
      camera.position
        .sub(controls.target)
        .multiplyScalar(newD / dist)
        .add(controls.target)
    dist = newD
    camera.near = size * 0.025
    camera.far = size * 40
    camera.updateProjectionMatrix()
    redraw()
  }
  function look(name: CameraName) {
    const ahead = {
      Perspective: [0.35, -1, 0.115],
      Front: [0, -1, 0],
      Left: [1, 0, 0],
      Right: [-1, 0, 0],
      Back: [0, 1, 0],
      Top: [0, -0.0001, 1],
    }
    controls.target.copy(focus).add(place).sub(home)
    camera.position.fromArray(ahead[name]).normalize().multiplyScalar(dist).add(controls.target)
    controls.update()
    redraw()
  }
  function remember(): CameraState | null {
    if (!dist) return null
    return {
      target: controls.target.clone().sub(place).add(home).toArray(),
      offset: camera.position.clone().sub(controls.target).divideScalar(dist).toArray(),
    }
  }
  function restore(state: CameraState) {
    controls.target.fromArray(state.target).add(place).sub(home)
    camera.position.fromArray(state.offset).multiplyScalar(dist).add(controls.target)
    controls.update()
    redraw()
  }
  function track(pose: Pose | null) {
    const [x, y] = pose?.position ?? rig.origin
    const step = new T.Vector3(x - place.x, y - place.y, 0)
    if (!step.lengthSq()) return
    place.add(step)
    controls.target.add(step)
    camera.position.add(step)
    const square = size / 4
    grid.position.x = focus.x + Math.round((x - rig.origin[0]) / square) * square
    grid.position.y = focus.y + Math.round((y - rig.origin[1]) / square) * square
  }
  function renderPose(pose: Pose | null) {
    setScenery(pose?.scenery ?? [])
    robot.apply(pose)
    track(pose)
    shade.position.set(
      focus.x + (pose ? pose.position[0] - rig.origin[0] : 0),
      focus.y + (pose ? pose.position[1] - rig.origin[1] : 0),
      0.001,
    )
    redraw()
  }
  function renderFeedback(f: Feedback | null) {
    live = twinPose(rig, f)
    renderPose(live.pose)
    colors()
  }
  function pin(joint: string) {
    const obj = byMotor.get(joint)
    const idx = rig.joints.findIndex((j) => j.name === joint)
    const target = new T.Vector3()
    if (obj) target.copy(obj.geometry.boundingSphere!.center).applyMatrix4(obj.matrixWorld)
    else if (idx >= 0) robot.links[idx].getWorldPosition(target)
    else return null
    target.project(camera)
    return { x: (w * (1 + target.x)) / 2, y: (h * (1 - target.y)) / 2 }
  }
  function axis(dir: T.Vector3) {
    return projectOrientation(dir, camera.quaternion)
  }
  function pick(x: number, y: number) {
    const bounds = canvas.getBoundingClientRect()
    const pointer = new T.Vector2(((x - bounds.left) / w) * 2 - 1, 1 - ((y - bounds.top) / h) * 2)
    ray.setFromCamera(pointer, camera)
    const hits = ray.intersectObjects(clickable, false)
    const first = hits[0]?.object.userData.joint as string | undefined
    const named = hits.find(
      (hit) => hit.object.userData.joint && byMotor.get(hit.object.userData.joint) === hit.object,
    )
    return named && named.distance < hits[0].distance + 0.05
      ? (named.object.userData.joint as string)
      : (first ?? null)
  }
  function hover(id: string | null) {
    if (id !== selectedHover) {
      selectedHover = id
      colors()
      redraw()
    }
  }
  function update(changes: Partial<Style>) {
    style = { ...style, ...changes }
    colors()
    resize()
    redraw()
  }
  function zoom(amount: number) {
    const d = camera.position.distanceTo(controls.target)
    camera.position
      .sub(controls.target)
      .setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, d * amount)))
      .add(controls.target)
    controls.update()
    redraw()
  }
  function center(pose: Pose | null) {
    const offset = camera.position.clone().sub(controls.target)
    const bounds = new T.Box3().setFromObject(robot.root)
    if (pose && !bounds.isEmpty()) bounds.getCenter(controls.target)
    else controls.target.copy(focus).add(place).sub(home)
    camera.position.copy(controls.target).add(offset)
    controls.update()
    redraw()
  }
  const ro = new ResizeObserver(resize)
  if (!poster) ro.observe(canvas)
  controls.addEventListener('change', redraw)
  controls.addEventListener('start', () => {
    drag = true
  })
  controls.addEventListener('end', () => {
    drag = false
  })
  resize()
  look('Perspective')
  renderPose(null)
  const materialsToFree = new Set<T.Material>()
  function dispose() {
    disposed = true
    cancelAnimationFrame(request)
    ro.disconnect()
    controls.dispose()
    stage.traverse((item) => {
      if (item instanceof T.Mesh || item instanceof T.LineSegments) {
        item.geometry.dispose()
        materialsToFree.add(item.material)
      }
    })
    for (const m of [...materials.values(), ...Object.values(wires), ...materialsToFree]) m.dispose()
    shade.material.map?.dispose()
    renderer?.dispose()
    renderer?.forceContextLoss()
  }
  return {
    pin,
    axis,
    pick,
    hover,
    look,
    zoom,
    update,
    center,
    remember,
    restore,
    renderFeedback,
    renderPose,
    dispose,
    get dragging() {
      return drag
    },
    software: !renderer,
    overlay(fn: () => void) {
      onOverlay = fn
    },
    capture() {
      draw()
      return canvas.toDataURL('image/png')
    },
  }
}
