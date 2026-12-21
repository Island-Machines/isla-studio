// Fit the visible envelope, including wide and fixed robots, without a humanoid hip assumption.
import * as THREE from 'three';
import { designOffsets, Kinematics } from '../lib/kinematics';
import { threeQuat, type RobotAssets } from '../lib/robot';
import { solidFor } from './parts';

export type Angle = 'three' | 'front' | 'side';
const up = new THREE.Vector3(0, 0, 1);
const one = new THREE.Vector3(1, 1, 1);

export class Framing {
  private parts = new Map<number, THREE.Box3>();
  private kin: Kinematics;
  private bounds = new THREE.Box3();
  private forward: THREE.Vector3;
  readonly center = new THREE.Vector3();
  constructor(private assets: RobotAssets) {
    const { meta } = assets;
    this.kin = new Kinematics(meta);
    for (const geom of meta.geoms) {
      if (meta.bodies[geom.body]?.kind === 'virtual') continue;
      const solid = solidFor(geom, assets);
      if (!solid) continue;
      if (!solid.boundingBox) solid.computeBoundingBox();
      const local = new THREE.Matrix4().compose(new THREE.Vector3(...geom.pos), threeQuat(geom.quat), one);
      const box = this.parts.get(geom.body) ?? new THREE.Box3();
      box.union(solid.boundingBox!.clone().applyMatrix4(local));
      this.parts.set(geom.body, box);
    }
    this.measure();
    const [x, y, z] = meta.info.forward;
    this.forward = new THREE.Vector3(x, y, z).applyQuaternion(threeQuat(this.kin.xquat, 4)).setZ(0).normalize();
    if (!this.forward.lengthSq()) this.forward.set(1, 0, 0);
  }
  /** Measure a whole preview relative to the base, so seeking doesn't move the camera. */
  measure(poses: ArrayLike<number>[] = [], design = this.assets.meta.design_values) {
    const kin = this.kin;
    const bounds = this.bounds.makeEmpty();
    const offsets = designOffsets(this.assets.meta, design);
    const m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      p = new THREE.Vector3(),
      part = new THREE.Box3();
    const include = (qpos: ArrayLike<number>) => {
      kin.compute(qpos, offsets);
      for (const [body, box] of this.parts) {
        p.fromArray(kin.xpos, 3 * body);
        p.x -= kin.xpos[3];
        p.y -= kin.xpos[4];
        threeQuat(kin.xquat, 4 * body, q);
        bounds.union(part.copy(box).applyMatrix4(m.compose(p, q, one)));
      }
    };
    include(this.assets.meta.stand);
    const samples = Math.min(poses.length, 64);
    for (let i = 0; i < samples; i++) include(poses[Math.round((i * (poses.length - 1)) / Math.max(1, samples - 1))]);
    if (bounds.isEmpty()) bounds.set(new THREE.Vector3(-0.25, -0.25, 0), new THREE.Vector3(0.25, 0.25, 1));
    bounds.getCenter(this.center);
  }
  direction(angle: Angle) {
    const arm = this.assets.meta.robot.fixed_base;
    const yaw = angle === 'side' ? -Math.PI / 2 : angle === 'front' ? 0 : arm ? -1.14 : -0.67;
    return this.forward
      .clone()
      .applyAxisAngle(up, yaw)
      .setZ(angle === 'three' ? 0.31 : 0.1)
      .normalize();
  }
  /** Fit every projected corner in its part of the screen, accounting for perspective. */
  distance(camera: THREE.PerspectiveCamera, dir: THREE.Vector3, width = 1, height = 1) {
    const half = this.bounds.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    const right = new THREE.Vector3().crossVectors(up, dir).normalize();
    const top = new THREE.Vector3().crossVectors(dir, right);
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    const corner = new THREE.Vector3();
    let d = 0.05;
    for (const x of [-half.x, half.x])
      for (const y of [-half.y, half.y])
        for (const z of [-half.z, half.z]) {
          corner.set(x, y, z);
          const w = Math.abs(corner.dot(right)) / (camera.aspect * width);
          const h = Math.abs(corner.dot(top)) / height;
          d = Math.max(d, corner.dot(dir) + (1.15 * Math.max(w, h)) / tan);
        }
    return d;
  }
}
