// Camera rig: applies a CameraPose (position, target, fov, lens shift) plus
// optional pointer parallax. Lens shift moves the subject in frame without
// rotating the camera, so copy and cube can share the frame (control-camera-lenses).
import { PerspectiveCamera, Vector3 } from 'three';
import type { CameraPose } from '../content/chapters';

const tmpTarget = new Vector3();
const tmpOffset = new Vector3();
const UP = new Vector3(0, 1, 0);

export class CameraRig {
  readonly camera: PerspectiveCamera;
  private shift: [number, number] = [0, 0];
  /** Pointer parallax in radians (yaw, pitch), already damped by the caller. */
  parallax: [number, number] = [0, 0];

  constructor(aspect: number) {
    this.camera = new PerspectiveCamera(24, aspect, 0.01, 40);
  }

  apply(pose: CameraPose) {
    const cam = this.camera;
    tmpTarget.set(pose.target[0], pose.target[1], pose.target[2]);
    cam.position.set(pose.position[0], pose.position[1], pose.position[2]);
    if (this.parallax[0] !== 0 || this.parallax[1] !== 0) {
      tmpOffset.copy(cam.position).sub(tmpTarget);
      tmpOffset.applyAxisAngle(UP, this.parallax[0]);
      const right = new Vector3().crossVectors(UP, tmpOffset).normalize();
      tmpOffset.applyAxisAngle(right, this.parallax[1]);
      cam.position.copy(tmpTarget).add(tmpOffset);
    }
    cam.lookAt(tmpTarget);
    let dirty = false;
    if (Math.abs(cam.fov - pose.fov) > 1e-4) {
      cam.fov = pose.fov;
      dirty = true;
    }
    if (dirty || this.shift[0] !== pose.shift[0] || this.shift[1] !== pose.shift[1]) {
      this.shift = [pose.shift[0], pose.shift[1]];
      this.updateProjection();
    }
  }

  setAspect(aspect: number) {
    this.camera.aspect = aspect;
    this.updateProjection();
  }

  private updateProjection() {
    const cam = this.camera;
    cam.updateProjectionMatrix();
    // Off-axis lens shift: ndc.x' = ndc.x + shiftX.
    cam.projectionMatrix.elements[8] = -this.shift[0];
    cam.projectionMatrix.elements[9] = -this.shift[1];
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }
}
