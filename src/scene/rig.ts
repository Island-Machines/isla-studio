import {
  Group,
  BufferGeometry,
  BufferAttribute,
  Vector3,
  Object3D,
  Quaternion,
  Matrix4,
  DynamicDrawUsage,
} from 'three'
import type { Feedback, Pose, Rig, Rotation, Signal, Vec } from '../model'

export function decode(rig: Rig, raw: ArrayBuffer) {
  let offset = 0
  function floats(n: number) {
    if (!Number.isSafeInteger(n) || n <= 0) throw Error('Invalid geometry range')
    const a = new Float32Array(raw, offset, n)
    offset += 4 * n
    return new BufferAttribute(a, 3)
  }
  const parts = rig.parts.map((p) => {
    if (!Number.isInteger(p.link) || p.link >= rig.joints.length || p.link < -1) throw Error('Invalid link')
    const geo = new BufferGeometry()
    geo.setAttribute('position', floats(3 * p.vertices))
    geo.setAttribute('normal', floats(3 * p.vertices))
    const index = new Uint32Array(raw, offset, p.faces * 3)
    offset += index.byteLength
    geo.setIndex(new BufferAttribute(index, 1))
    geo.computeBoundingSphere()
    const edges = new BufferGeometry()
    if (p.lines) edges.setAttribute('position', floats(3 * p.lines))
    return { p, geo, edges }
  })
  if (offset !== raw.byteLength) throw Error('Profile size does not match the scene')
  return parts
}

// Compute the visible perimeter in screen space, using original 3D vertices
// for depth testing. An articulated housing needs no view-specific geometry.
export function housingOutline(edges: BufferGeometry, shell: Vec[]) {
  const seams = edges.getAttribute('position')
  const first = seams?.count ?? 0
  const vertices = new Float32Array((first + shell.length * 2) * 3)
  if (seams) vertices.set(seams.array)
  const positions = new BufferAttribute(vertices, 3).setUsage(DynamicDrawUsage)
  edges.setAttribute('position', positions)
  const points = shell.map((v) => ({ v, p: new Vector3() }))
  const hull: typeof points = []
  function add(point: (typeof points)[number], start: number) {
    while (hull.length > start + 1) {
      const a = hull[hull.length - 2].p
      const b = hull[hull.length - 1].p
      // Treat roundoff from edge-on projections as collinear.
      if ((b.x - a.x) * (point.p.y - a.y) > (b.y - a.y) * (point.p.x - a.x) + 1e-12) break
      hull.pop()
    }
    hull.push(point)
  }
  return (clip: Matrix4) => {
    for (const { v, p } of points) {
      p.fromArray(v).applyMatrix4(clip)
      // Skip the rim, leaving the actual seams, if it straddles the near plane.
      if (!(p.z >= -1 && p.z <= 1)) {
        edges.setDrawRange(0, first)
        return
      }
    }
    points.sort((a, b) => a.p.x - b.p.x || a.p.y - b.p.y)
    hull.length = 0
    for (const p of points) add(p, 0)
    const corner = hull.length - 1
    for (let i = points.length - 2; i >= 0; i--) add(points[i], corner)
    let end = first
    for (let i = 1; i < hull.length; i++) {
      positions.setXYZ(end++, ...hull[i - 1].v)
      positions.setXYZ(end++, ...hull[i].v)
    }
    edges.setDrawRange(0, end)
    positions.clearUpdateRanges()
    positions.addUpdateRange(first * 3, (end - first) * 3)
    positions.needsUpdate = true
  }
}

// Visual meshes are baked in a common home frame. Each pivot moves its entire
// downstream chain; stator meshes can live on the parent side of the pivot.
export function skeleton(rig: Rig) {
  const root = new Group()
  const links: Object3D[] = []
  const axes: Vector3[] = []
  const centers: Vector3[] = []
  rig.joints.forEach((j, i) => {
    if (!Number.isInteger(j.parent) || j.parent >= i || j.parent < -1) throw Error('Invalid joint hierarchy')
    const link = new Group()
    const pivot = new Vector3(...j.anchor)
    link.position.copy(pivot)
    if (j.parent !== -1) link.position.sub(centers[j.parent])
    axes.push(new Vector3(...j.axis).normalize())
    centers.push(pivot)
    links.push(link)
    ;(links[j.parent] ?? root).add(link)
  })
  function attach(item: Object3D, link: number) {
    if (centers[link]) item.position.copy(centers[link]).negate()
    ;(links[link] ?? root).add(item)
  }
  function apply(pose: Pose | null) {
    root.position.fromArray(pose?.position ?? rig.origin)
    const [w, x, y, z] = pose?.orientation ?? [1, 0, 0, 0]
    root.quaternion.set(x, y, z, w).normalize()
    links.forEach((link, i) => {
      const q = pose?.angles[i]
      link.quaternion.setFromAxisAngle(axes[i], q != null && Number.isFinite(q) ? q - rig.joints[i].ref : 0)
    })
    root.updateMatrixWorld(true)
  }
  return { root, links, attach, apply }
}

export function twinPose(rig: Rig, reading: Feedback | null) {
  const signals = new Map<string, Signal>(reading?.joints.map((j) => [j.name, j]))
  const hasBase = reading?.base_wxyz.length === 4
  const unknown: boolean[] = []
  const angles = rig.joints.map((j, i) => {
    const joint = signals.get(j.name)
    const missing = !joint || joint.online === false || joint.position_rad == null
    unknown[i] = missing || Boolean(unknown[j.parent])
    return missing ? j.ref : joint.position_rad!
  })
  const pose: Pose = {
    position: rig.origin,
    orientation: hasBase ? (reading!.base_wxyz as Rotation) : [1, 0, 0, 0],
    angles,
  }
  return { pose, unknown, signals, hasBase }
}

// Use actual rest bounds for offset, wide and fixed-base profiles.
export function framing(rig: Rig, poster = false) {
  const [low, high] = rig.bounds
  const span = high.map((v, i) => v - low[i])
  const height = span[2],
    width = Math.max(span[0], span[1])
  const center = new Vector3()
    .fromArray(low)
    .lerp(new Vector3().fromArray(high), 0.5)
    .add(new Vector3(...rig.origin))
  if (!poster) center.z -= height * 0.063
  return { height, width, size: Math.max(height, width), center }
}

export function projectOrientation(v: Vector3, cam: Quaternion) {
  return v.applyQuaternion(cam.clone().invert())
}
