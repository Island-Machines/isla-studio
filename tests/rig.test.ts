import { it, expect, describe } from 'vitest'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { Quaternion, Vector3, Matrix4, BufferGeometry, Float32BufferAttribute } from 'three'
import {
  angle,
  euler,
  groupVersions,
  programStatus,
  summarize,
  type Feedback,
  type Pose,
  type Rig,
  type Signal,
  type Version,
} from '../src/model'
import { decode, skeleton, twinPose, framing, housingOutline } from '../src/scene/rig'
import { envelope, stepTicks } from '../src/series'

const rig: Rig = JSON.parse(readFileSync('profiles/luma-1/rig.json', 'utf8'))
const signal: Signal = {
  name: rig.joints[0].name,
  position_rad: 0.35,
  velocity_rad_s: null,
  online: true,
  temperature_c: null,
  current_a: null,
  fault: null,
}
const feedback: Feedback = {
  timestamp_ms: 1,
  joints: [signal],
  base_wxyz: [],
  battery_pct: null,
  voltage_v: null,
  program: null,
  digest: null,
  program_running: null,
}
it('preserves fixed CAD seams and changes the outline as the camera moves', () => {
  const housings = rig.parts.filter((p) => p.motor)
  expect(housings).toHaveLength(19)
  for (const p of housings) {
    expect(p.shell?.length).toBeGreaterThan(10)
    expect(p.lines).toBeGreaterThan(0)
    expect(p.lines).toBeLessThan(2000)
  }
  const edges = new BufferGeometry()
  const seam = [0, 0, 0, 1, 1, 0]
  edges.setAttribute('position', new Float32BufferAttribute(seam, 3))
  const update = housingOutline(edges, [
    [-1, -1, 0],
    [1, -1, 0],
    [1, 1, 0],
    [-1, 1, 0],
    [0, 0, 1],
  ])
  update(new Matrix4())
  expect(edges.drawRange.count).toBe(10)
  const v = edges.getAttribute('position').array
  expect(Array.from(v.slice(0, 6))).toEqual(seam)
  expect(
    v
      .slice(6, 30)
      .filter((_, i) => i % 3 === 2)
      .every((z) => z === 0),
  ).toBe(true)
  update(new Matrix4().makeRotationY(Math.PI / 2))
  expect(edges.drawRange.count).toBe(8)
  update(new Matrix4().makeTranslation(0, 0, -2))
  expect(edges.drawRange.count).toBe(2)
})
describe('Measured state', () => {
  it('keeps idle, running and unknown states distinct', () => {
    expect(programStatus(feedback, true)).toBe('No program report')
    expect(programStatus({ ...feedback, program_running: false }, true)).toBe('Idle')
    expect(programStatus({ ...feedback, program_running: true }, true)).toBe('Running')
    expect(programStatus({ ...feedback, program: 'A' }, true)).toBe('No program report')
    expect(programStatus({ ...feedback, program_running: true, program: 'A' }, true)).toBe('Running · A')
    expect(programStatus({ ...feedback, program: 'A' }, false)).toBe('Unknown')
  })
  it('masks absent joints and does not use offline positions', () => {
    const blank = twinPose(rig, null)
    expect(blank.unknown.every(Boolean)).toBe(true)
    const result = twinPose(rig, feedback)
    expect(result.pose.angles[0]).toBe(0.35)
    expect(result.unknown[0]).toBe(false)
    expect(result.hasBase).toBe(false)
    const missing = twinPose(rig, { ...feedback, joints: [{ ...signal, online: false }] })
    expect(missing.pose.angles[0]).toBe(rig.joints[0].ref)
    expect(missing.unknown[0]).toBe(true)
    expect(summarize([signal, { ...signal, name: 'another', online: false, fault: 'test' }], rig)).toEqual({
      faults: 0,
      offline: 0,
      online: 1,
      total: 19,
    })
  })
  it('uses the IMU in scalar-first order and preserves unavailable values', () => {
    const packet = { ...feedback, base_wxyz: [Math.SQRT1_2, 0, 0, Math.SQRT1_2] }
    const result = twinPose(rig, packet)
    expect(euler(result.pose.orientation)[2]).toBeCloseTo(Math.PI / 2, 9)
    expect(euler([])).toEqual([])
    expect(angle(null)).toBe('—')
    expect(angle(-0.00000001)).toBe('0.0°')
  })
})
it('frames a third-party arm away from the world origin', () => {
  const { center, size } = framing(
    {
      ...rig,
      origin: [0, 1, 2],
      bounds: [
        [3, 0, 0.5],
        [3.5, 1, 0.8],
      ],
    },
    true,
  )
  expect(center.toArray()).toEqual([3.25, 1.5, 2.65])
  expect(size).toBe(1)
})
describe('Luma-1 CAD', () => {
  it('maps all 19 motors to mesh surfaces and consumes the exact binary length', () => {
    const raw = readFileSync('profiles/luma-1/scene.bin')
    const bytes = Uint8Array.from(raw).buffer
    const parts = decode(rig, bytes)
    expect(new Set(parts.map((i) => i.p.motor).filter(Boolean)).size).toBe(19)
    expect(parts.every((i) => i.geo.boundingSphere!.radius > 0)).toBeTruthy()
    expect(() => decode(rig, bytes.slice(0, 64))).toThrow()
  })
  it('matches MuJoCo forward kinematics for every hinge and arbitrary base poses', () => {
    const s = skeleton(rig)
    const poses: (Pose & { anchors: number[][]; axes: number[][] })[] = JSON.parse(
      execFileSync(process.env.STUDIO_TEST_PYTHON || 'python', ['-IB', 'tests/reference_pose.py'], {
        encoding: 'utf8',
      }),
    )
    for (const pose of poses) {
      s.apply(pose)
      expect(s.links).toHaveLength(pose.anchors.length)
      s.links.forEach((link, i) => {
        const point = link.getWorldPosition(new Vector3())
        const axis = new Vector3(...rig.joints[i].axis).applyQuaternion(
          link.getWorldQuaternion(new Quaternion()),
        )
        expect(point.distanceTo(new Vector3().fromArray(pose.anchors[i]))).toBeLessThan(1e-6)
        expect(axis.distanceTo(new Vector3().fromArray(pose.axes[i]))).toBeLessThan(1e-6)
      })
    }
  }, 15000)
  it('rejects cyclic parent references', () => {
    const bad = structuredClone(rig)
    bad.joints[0].parent = 0
    expect(() => skeleton(bad)).toThrow()
  })
})
it('decimates long plots without dropping the extrema or endpoints', () => {
  const points = Array.from({ length: 180000 }, (_, i) => [i, i === 16123 ? 1e3 : i === 16124 ? -1e3 : 0])
  const compact = envelope(points)
  expect(compact.length).toBeLessThanOrEqual(1200)
  expect(compact[0]).toEqual(points[0])
  expect(compact.at(-1)).toEqual(points.at(-1))
  expect(compact).toContainEqual([16123, 1e3])
  expect(compact).toContainEqual([16124, -1e3])
  expect(stepTicks(1, 12)).toEqual([1, 4, 7, 9, 12])
})
it('groups program revisions in descending order', () => {
  const data = [
    { name: 'Reach', version: 1 },
    { name: 'Run', version: 2 },
    { name: 'Reach', version: 3 },
  ] as Version[]
  const results = groupVersions(data)
  expect(results.map((group) => group[0].version)).toEqual([3, 2])
})
