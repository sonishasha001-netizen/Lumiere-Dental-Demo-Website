import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface MolarAssets {
  rootGroup: THREE.Group;
  boundingSphereRadius: number;
  dispose: () => void;
}

function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function mesialRootCenter(t: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  const y = mix(0.24, -1.46, clamped);
  const x = -0.27 - 0.19 * Math.sin(clamped * Math.PI * 0.82) + 0.12 * clamped * clamped;
  return [x, y, 0];
}

export function distalRootCenter(t: number): [number, number, number] {
  const clamped = Math.max(0, Math.min(1, t));
  const y = mix(0.24, -1.40, clamped);
  const x = 0.27 + 0.15 * Math.sin(clamped * Math.PI * 0.72) + 0.08 * clamped;
  return [x, y, 0];
}

function rootSdf(px: number, py: number, pz: number, isMesial: boolean): number {
  const yTop = 0.24;
  const yBot = isMesial ? -1.46 : -1.40;
  const invSpan = 1 / (yTop - yBot);
  const t = Math.max(0, Math.min(1, (yTop - py) * invSpan));
  const [cx, cy] = isMesial ? mesialRootCenter(t) : distalRootCenter(t);
  const slope = isMesial
    ? (-0.19 * Math.PI * 0.82 * Math.cos(t * Math.PI * 0.82) + 0.24 * t) * invSpan
    : (0.15 * Math.PI * 0.72 * Math.cos(t * Math.PI * 0.72) + 0.16) * invSpan;

  const taper = 1.0 - 0.56 * Math.pow(t, 0.86);
  const tip = 1.0 - 0.12 * smoothstep(0.86, 1.0, t);
  const rx = (isMesial ? 0.285 : 0.275) * taper * tip;
  const rz = (isMesial ? 0.375 : 0.325) * taper * tip;

  const dx = (px - cx) / rx;
  const dy = (py - cy) / rx;
  const dz = pz / rz;
  return (
    ((Math.sqrt(dx * dx + dy * dy + dz * dz) - 1.0) * Math.min(rx, rz)) /
    Math.sqrt(1 + slope * slope * 0.5)
  );
}

function crownSdf(px: number, py: number, pz: number): number {
  const u = smoothstep(0.05, 1.42, py);
  const bulge = Math.sin(u * Math.PI * 0.78);
  const crownScale = mix(0.66, 1.0, Math.pow(Math.max(0, bulge), 0.65)) * (1.0 - 0.10 * u * u);
  const midPinch = 1.0 - 0.06 * Math.exp(-(px * px) / 0.11) * smoothstep(0.20, 0.90, u);
  const lingualTaper = 1.0 - 0.05 * smoothstep(-0.6, 0.6, -pz);

  const rx = 0.96 * crownScale * lingualTaper;
  const rz = 0.82 * crownScale * midPinch;

  const ax = Math.abs(px) / rx;
  const az = Math.abs(pz) / rz;
  const pNorm = Math.pow(Math.pow(ax, 2.75) + Math.pow(az, 2.75), 1 / 2.75);
  const dRadial = (pNorm - 1.0) * Math.min(rx, rz) * 0.88;

  // 4 realistic molar cusps + central fossa + developmental grooves
  const nx = px / 0.88;
  const nz = pz / 0.76;
  const r2 = nx * nx + nz * nz;
  const cuspRelief =
    Math.exp(-((nx - 0.43) ** 2 / 0.15 + (nz - 0.37) ** 2 / 0.14)) * 0.17 +
    Math.exp(-((nx + 0.41) ** 2 / 0.15 + (nz - 0.39) ** 2 / 0.14)) * 0.19 +
    Math.exp(-((nx - 0.41) ** 2 / 0.15 + (nz + 0.37) ** 2 / 0.14)) * 0.16 +
    Math.exp(-((nx + 0.43) ** 2 / 0.15 + (nz + 0.37) ** 2 / 0.14)) * 0.18;
  const fossa = -0.14 * Math.exp(-r2 / 0.11);
  const grooveMD = -0.042 * Math.exp(-(nz * nz) / 0.028) * smoothstep(0.68, 0.05, Math.abs(nx));
  const grooveBL = -0.038 * Math.exp(-(nx * nx) / 0.028) * smoothstep(0.68, 0.05, Math.abs(nz));
  const occlusalDome = -0.14 * smoothstep(0.42, 1.32, r2);

  const yOcclusal = 1.25 + cuspRelief + fossa + grooveMD + grooveBL + occlusalDome;
  const dTop = (py - yOcclusal) * 0.82;
  const dBot = (0.18 - py) * 0.82;
  const dVert = smax(dTop, dBot, 0.26);
  return smax(dRadial, dVert, 0.28);
}

export function toothSdf(x: number, y: number, z: number): number {
  const dCrown = y < -0.25 ? (0.18 - y) * 0.82 : crownSdf(x, y, z);
  const dM = rootSdf(x, y, z, true);
  const dD = rootSdf(x, y, z, false);
  const dRoots = smin(dM, dD, 0.16);
  return smin(dCrown, dRoots, 0.22);
}

function pulpCanalSdf(px: number, py: number, pz: number, isMesial: boolean): number {
  const yTop = 0.28;
  const yBot = isMesial ? -1.36 : -1.30;
  const invSpan = 1 / (yTop - yBot);
  const t = Math.max(0, Math.min(1, (yTop - py) * invSpan));
  const origT = ((0.24 - py) / (isMesial ? 1.70 : 1.64));
  const [cx, cy] = isMesial ? mesialRootCenter(origT) : distalRootCenter(origT);
  const r = mix(0.115, 0.028, Math.pow(t, 0.82));
  const dx = px - cx;
  const dy = py - cy;
  const dz = pz / (isMesial ? 1.24 : 1.12);
  return (Math.sqrt(dx * dx + dy * dy + dz * dz) - r);
}

function pulpSdf(x: number, y: number, z: number): number {
  // Central coronal pulp chamber with 4 subtle pulp horns pointing toward cusps
  const hornLift =
    Math.exp(-((x - 0.30) ** 2 / 0.055 + (z - 0.24) ** 2 / 0.05)) * 0.17 +
    Math.exp(-((x + 0.29) ** 2 / 0.055 + (z - 0.25) ** 2 / 0.05)) * 0.18 +
    Math.exp(-((x - 0.29) ** 2 / 0.055 + (z + 0.24) ** 2 / 0.05)) * 0.16 +
    Math.exp(-((x + 0.30) ** 2 / 0.055 + (z + 0.24) ** 2 / 0.05)) * 0.17;

  const u = smoothstep(0.06, 0.72, y);
  const rx = mix(0.28, 0.43, Math.sin(u * Math.PI * 0.78));
  const rz = mix(0.21, 0.33, Math.sin(u * Math.PI * 0.78));
  const pNorm = Math.pow(
    Math.pow(Math.abs(x) / rx, 2.4) + Math.pow(Math.abs(z) / rz, 2.4),
    1 / 2.4,
  );
  const dRad = (pNorm - 1.0) * Math.min(rx, rz);
  const yCeiling = 0.56 + hornLift - 0.12 * (x * x + z * z);
  const dTop = y - yCeiling;
  const dBot = 0.08 - y;
  const dChamber = smax(dRad, smax(dTop, dBot, 0.14), 0.14);

  const dCanalM = pulpCanalSdf(x, y, z, true);
  const dCanalD = pulpCanalSdf(x, y, z, false);
  const dCanals = smin(dCanalM, dCanalD, 0.08);
  return smin(dChamber, dCanals, 0.12);
}

const EDGE_CORNERS = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
  [0, 2],
  [1, 3],
  [4, 6],
  [5, 7],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
] as const;

const CORNER_OFFSETS = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 1],
] as const;

function extractSurfaceNetsGeometry(
  sdfFn: (x: number, y: number, z: number) => number,
  bounds: {minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number},
  dims: [number, number, number],
  taubinPasses = 2,
): THREE.BufferGeometry {
  const [nx, ny, nz] = dims;
  const dx = (bounds.maxX - bounds.minX) / nx;
  const dy = (bounds.maxY - bounds.minY) / ny;
  const dz = (bounds.maxZ - bounds.minZ) / nz;
  const strideY = nx + 1;
  const strideZ = (nx + 1) * (ny + 1);
  const field = new Float32Array((nx + 1) * (ny + 1) * (nz + 1));

  for (let k = 0; k <= nz; k++) {
    const z = bounds.minZ + k * dz;
    for (let j = 0; j <= ny; j++) {
      const y = bounds.minY + j * dy;
      const base = k * strideZ + j * strideY;
      for (let i = 0; i <= nx; i++) {
        field[base + i] = sdfFn(bounds.minX + i * dx, y, z);
      }
    }
  }

  const cellVerts = new Int32Array(nx * ny * nz).fill(-1);
  const verts: number[] = [];
  const vals = new Float32Array(8);

  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        let mask = 0;
        for (let c = 0; c < 8; c++) {
          const co = CORNER_OFFSETS[c];
          const v = field[(k + co[2]) * strideZ + (j + co[1]) * strideY + (i + co[0])];
          vals[c] = v;
          if (v < 0) mask |= 1 << c;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0;
        let sy = 0;
        let sz = 0;
        let cnt = 0;
        for (let e = 0; e < 12; e++) {
          const a = EDGE_CORNERS[e][0];
          const b = EDGE_CORNERS[e][1];
          if (((mask >> a) & 1) === ((mask >> b) & 1)) continue;
          const va = vals[a];
          const vb = vals[b];
          const t = va / (va - vb);
          const ca = CORNER_OFFSETS[a];
          const cb = CORNER_OFFSETS[b];
          sx += ca[0] + (cb[0] - ca[0]) * t;
          sy += ca[1] + (cb[1] - ca[1]) * t;
          sz += ca[2] + (cb[2] - ca[2]) * t;
          cnt++;
        }
        const vIdx = verts.length / 3;
        verts.push(
          bounds.minX + (i + sx / cnt) * dx,
          bounds.minY + (j + sy / cnt) * dy,
          bounds.minZ + (k + sz / cnt) * dz,
        );
        cellVerts[(k * ny + j) * nx + i] = vIdx;
      }
    }
  }

  const indices: number[] = [];
  const cellIdx = (i: number, j: number, k: number) => (k * ny + j) * nx + i;

  for (let k = 1; k < nz; k++) {
    for (let j = 1; j < ny; j++) {
      for (let i = 1; i < nx; i++) {
        const p0 = field[k * strideZ + j * strideY + i];
        if (i < nx) {
          const p1 = field[k * strideZ + j * strideY + (i + 1)];
          if ((p0 < 0) !== (p1 < 0)) {
            const v0 = cellVerts[cellIdx(i, j - 1, k - 1)];
            const v1 = cellVerts[cellIdx(i, j, k - 1)];
            const v2 = cellVerts[cellIdx(i, j, k)];
            const v3 = cellVerts[cellIdx(i, j - 1, k)];
            if (v0 >= 0 && v1 >= 0 && v2 >= 0 && v3 >= 0) {
              if (p0 < 0) indices.push(v0, v1, v2, v0, v2, v3);
              else indices.push(v0, v2, v1, v0, v3, v2);
            }
          }
        }
        if (j < ny) {
          const p1 = field[k * strideZ + (j + 1) * strideY + i];
          if ((p0 < 0) !== (p1 < 0)) {
            const v0 = cellVerts[cellIdx(i - 1, j, k - 1)];
            const v1 = cellVerts[cellIdx(i - 1, j, k)];
            const v2 = cellVerts[cellIdx(i, j, k)];
            const v3 = cellVerts[cellIdx(i, j, k - 1)];
            if (v0 >= 0 && v1 >= 0 && v2 >= 0 && v3 >= 0) {
              if (p0 < 0) indices.push(v0, v1, v2, v0, v2, v3);
              else indices.push(v0, v2, v1, v0, v3, v2);
            }
          }
        }
        if (k < nz) {
          const p1 = field[(k + 1) * strideZ + j * strideY + i];
          if ((p0 < 0) !== (p1 < 0)) {
            const v0 = cellVerts[cellIdx(i - 1, j - 1, k)];
            const v1 = cellVerts[cellIdx(i, j - 1, k)];
            const v2 = cellVerts[cellIdx(i, j, k)];
            const v3 = cellVerts[cellIdx(i - 1, j, k)];
            if (v0 >= 0 && v1 >= 0 && v2 >= 0 && v3 >= 0) {
              if (p0 < 0) indices.push(v0, v1, v2, v0, v2, v3);
              else indices.push(v0, v2, v1, v0, v3, v2);
            }
          }
        }
      }
    }
  }

  const vCount = verts.length / 3;
  const pos = new Float32Array(verts);

  // Build adjacency for volume-preserving Taubin smoothing
  if (taubinPasses > 0 && vCount > 0) {
    const neighbors: number[][] = Array.from({length: vCount}, () => []);
    for (let t = 0; t < indices.length; t += 3) {
      const a = indices[t];
      const b = indices[t + 1];
      const c = indices[t + 2];
      neighbors[a].push(b, c);
      neighbors[b].push(a, c);
      neighbors[c].push(a, b);
    }
    const tmp = new Float32Array(pos.length);
    const applyPass = (factor: number) => {
      for (let v = 0; v < vCount; v++) {
        const nb = neighbors[v];
        if (!nb.length) {
          tmp[v * 3] = pos[v * 3];
          tmp[v * 3 + 1] = pos[v * 3 + 1];
          tmp[v * 3 + 2] = pos[v * 3 + 2];
          continue;
        }
        let ax = 0;
        let ay = 0;
        let az = 0;
        for (let m = 0; m < nb.length; m++) {
          const ni = nb[m] * 3;
          ax += pos[ni];
          ay += pos[ni + 1];
          az += pos[ni + 2];
        }
        const inv = 1 / nb.length;
        const vx = pos[v * 3];
        const vy = pos[v * 3 + 1];
        const vz = pos[v * 3 + 2];
        tmp[v * 3] = vx + factor * (ax * inv - vx);
        tmp[v * 3 + 1] = vy + factor * (ay * inv - vy);
        tmp[v * 3 + 2] = vz + factor * (az * inv - vz);
      }
      pos.set(tmp);
    };
    for (let p = 0; p < taubinPasses; p++) {
      applyPass(0.45);
      applyPass(-0.47);
    }
  }

  // Analytical SDF gradient normals + smooth cylindrical-planar UVs
  const normals = new Float32Array(pos.length);
  const uvs = new Float32Array(vCount * 2);
  const eps = 0.008;

  for (let v = 0; v < vCount; v++) {
    const x = pos[v * 3];
    const y = pos[v * 3 + 1];
    const z = pos[v * 3 + 2];
    const gx = sdfFn(x + eps, y, z) - sdfFn(x - eps, y, z);
    const gy = sdfFn(x, y + eps, z) - sdfFn(x, y - eps, z);
    const gz = sdfFn(x, y, z + eps) - sdfFn(x, y, z - eps);
    const len = Math.hypot(gx, gy, gz) || 1;
    normals[v * 3] = gx / len;
    normals[v * 3 + 1] = gy / len;
    normals[v * 3 + 2] = gz / len;
    uvs[v * 2] = Math.atan2(z, x) / (Math.PI * 2) + 0.5;
    uvs[v * 2 + 1] = (y - bounds.minY) / (bounds.maxY - bounds.minY);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeTangents();
  geometry.computeBoundingSphere();
  return geometry;
}

function buildTaperedTube(
  points: THREE.Vector3[],
  rStart: number,
  rEnd: number,
  tubularSegments: number,
  radialSegments = 7,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const vertCount = (tubularSegments + 1) * (radialSegments + 1);
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  const p = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, p);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = mix(rStart, rEnd, Math.pow(u, 0.85));

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);
      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.copy(p).addScaledVector(normal, radius);
      const idx = i * (radialSegments + 1) + j;
      positions[idx * 3] = vertex.x;
      positions[idx * 3 + 1] = vertex.y;
      positions[idx * 3 + 2] = vertex.z;
      normals[idx * 3] = normal.x;
      normals[idx * 3 + 1] = normal.y;
      normals[idx * 3 + 2] = normal.z;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = j / radialSegments;
    }
  }

  for (let j = 1; j <= tubularSegments; j++) {
    for (let i = 1; i <= radialSegments; i++) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1);
      const b = (radialSegments + 1) * j + (i - 1);
      const c = (radialSegments + 1) * j + i;
      const d = (radialSegments + 1) * (j - 1) + i;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function clampInsideTooth(pt: THREE.Vector3, minClearance = 0.20): THREE.Vector3 {
  const d = toothSdf(pt.x, pt.y, pt.z);
  if (d <= -minClearance) return pt;
  const eps = 0.01;
  const gx = toothSdf(pt.x + eps, pt.y, pt.z) - toothSdf(pt.x - eps, pt.y, pt.z);
  const gy = toothSdf(pt.x, pt.y + eps, pt.z) - toothSdf(pt.x, pt.y - eps, pt.z);
  const gz = toothSdf(pt.x, pt.y, pt.z + eps) - toothSdf(pt.x, pt.y, pt.z - eps);
  const len = Math.hypot(gx, gy, gz) || 1;
  const push = d + minClearance;
  return new THREE.Vector3(
    pt.x - (gx / len) * push,
    pt.y - (gy / len) * push,
    pt.z - (gz / len) * push,
  );
}

function buildInternalPathPoints(
  isMesial: boolean,
  phaseOffset: number,
  radialOffset: number,
  crownTarget: THREE.Vector3,
): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const rootSteps = 10;
  for (let i = 0; i <= rootSteps; i++) {
    const t = mix(0.95, 0.08, i / rootSteps);
    const [cx, cy] = isMesial ? mesialRootCenter(t) : distalRootCenter(t);
    const angle = phaseOffset + t * 5.2;
    const amp = radialOffset * (0.4 + 0.6 * (1 - t));
    const p = new THREE.Vector3(
      cx + Math.cos(angle) * amp * 0.75,
      cy,
      Math.sin(angle) * amp * 1.15,
    );
    pts.push(clampInsideTooth(p, 0.14));
  }
  const midCrown = new THREE.Vector3(
    mix(pts[pts.length - 1].x, crownTarget.x, 0.55),
    mix(pts[pts.length - 1].y, crownTarget.y, 0.45),
    mix(pts[pts.length - 1].z, crownTarget.z, 0.55),
  );
  pts.push(clampInsideTooth(midCrown, 0.22));
  pts.push(clampInsideTooth(crownTarget.clone(), 0.22));
  return pts;
}

function createEnamelMicroMaps(maxAnisotropy: number): {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;
  const bImg = bCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    // Fine horizontal enamel perikymata striae
    const band = Math.sin(v * Math.PI * 56) * 0.5 + 0.5;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const wave = Math.sin(u * Math.PI * 14 + v * 6.28) * 0.5 + 0.5;
      const micro = (Math.sin(x * 0.73 + y * 1.17) * 0.5 + 0.5) * 0.3;
      const idx = (y * size + x) * 4;

      const roughVal = Math.round(14 + band * 14 + wave * 8 + micro * 10);
      rImg.data[idx] = roughVal;
      rImg.data[idx + 1] = roughVal;
      rImg.data[idx + 2] = roughVal;
      rImg.data[idx + 3] = 255;

      const bumpVal = Math.round(120 + band * 24 + wave * 12);
      bImg.data[idx] = bumpVal;
      bImg.data[idx + 1] = bumpVal;
      bImg.data[idx + 2] = bumpVal;
      bImg.data[idx + 3] = 255;
    }
  }
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return {roughnessMap, bumpMap};
}

export function buildAnatomicalMolarGroup(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): MolarAssets {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'AdultHumanMolar';

  const disposables: Array<{dispose: () => void}> = [];

  // 1. Translucent Outer Enamel & Root Cementum Shell
  const outerGeo = extractSurfaceNetsGeometry(
    toothSdf,
    {minX: -1.16, maxX: 1.16, minY: -1.66, maxY: 1.56, minZ: -1.04, maxZ: 1.04},
    [54, 76, 50],
    2,
  );
  disposables.push(outerGeo);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const {roughnessMap, bumpMap} = createEnamelMicroMaps(maxAniso);
  disposables.push(roughnessMap, bumpMap);

  const enamelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x88e3ff),
    attenuationColor: new THREE.Color(0x1674b8),
    attenuationDistance: 1.55,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: isSoftwareGl,
    opacity: isSoftwareGl ? 0.29 : 1.0,
    depthWrite: !isSoftwareGl,
    ior: 1.60,
    thickness: 0.95,
    roughness: 0.085,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.055,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(0xe6fbff),
    envMapIntensity: 1.45,
    roughnessMap,
    bumpMap,
    bumpScale: 0.0045,
    side: THREE.FrontSide,
  });

  // Subtle icy-cyan Fresnel rim highlight injected into PBR physical shader
  enamelMat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `
      #include <emissivemap_fragment>
      float fresnelTerm = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.75);
      totalEmissiveRadiance += vec3(0.18, 0.72, 0.96) * fresnelTerm * 0.55;
      `,
    );
  };
  disposables.push(enamelMat);

  const enamelMesh = new THREE.Mesh(outerGeo, enamelMat);
  enamelMesh.name = 'EnamelShell';
  enamelMesh.renderOrder = 6;
  rootGroup.add(enamelMesh);

  // 2. Translucent Inner Dentin Matrix (shows realistic enamel thickness halo)
  const dentinGeo = extractSurfaceNetsGeometry(
    (x, y, z) => toothSdf(x, y, z) + 0.13,
    {minX: -1.04, maxX: 1.04, minY: -1.52, maxY: 1.42, minZ: -0.92, maxZ: 0.92},
    [38, 54, 34],
    1,
  );
  disposables.push(dentinGeo);

  const dentinMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x3baae0),
    roughness: 0.36,
    metalness: 0.0,
    transparent: true,
    opacity: 0.11,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  disposables.push(dentinMat);

  const dentinMesh = new THREE.Mesh(dentinGeo, dentinMat);
  dentinMesh.name = 'InnerDentin';
  dentinMesh.renderOrder = 3;
  rootGroup.add(dentinMesh);

  // 3. Central Pulp Chamber & Twin Root Canals Envelope
  const pulpGeo = extractSurfaceNetsGeometry(
    pulpSdf,
    {minX: -0.68, maxX: 0.68, minY: -1.44, maxY: 0.92, minZ: -0.52, maxZ: 0.52},
    [38, 56, 30],
    2,
  );
  disposables.push(pulpGeo);

  const pulpMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xff5a3c),
    emissive: new THREE.Color(0x631108),
    emissiveIntensity: 0.52,
    roughness: 0.32,
    metalness: 0.05,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  disposables.push(pulpMat);

  const pulpMesh = new THREE.Mesh(pulpGeo, pulpMat);
  pulpMesh.name = 'PulpChamberAndCanals';
  pulpMesh.renderOrder = 2;
  rootGroup.add(pulpMesh);

  // 4. Red Arterial Blood Vessels (Primary trunks + coronal arch + 4 horn branches + fine capillaries)
  const arterialParts: THREE.BufferGeometry[] = [];
  const venularParts: THREE.BufferGeometry[] = [];
  const nerveParts: THREE.BufferGeometry[] = [];

  // Primary mesial & distal arterial trunks ascending into central pulp plexus
  arterialParts.push(
    buildTaperedTube(
      buildInternalPathPoints(true, 0.2, 0.022, new THREE.Vector3(-0.08, 0.42, 0.02)),
      0.014,
      0.030,
      26,
      7,
    ),
    buildTaperedTube(
      buildInternalPathPoints(false, 2.4, 0.020, new THREE.Vector3(0.08, 0.42, -0.02)),
      0.013,
      0.029,
      26,
      7,
    ),
  );

  // Prominent anastomosing central coronal vascular arch
  arterialParts.push(
    buildTaperedTube(
      [
        new THREE.Vector3(-0.20, 0.26, 0.02),
        new THREE.Vector3(-0.08, 0.42, 0.05),
        new THREE.Vector3(0.0, 0.45, 0.0),
        new THREE.Vector3(0.09, 0.41, -0.04),
        new THREE.Vector3(0.20, 0.26, -0.02),
      ].map((p) => clampInsideTooth(p, 0.24)),
      0.024,
      0.024,
      20,
      7,
    ),
  );

  // 4 Cusp Horn arterial branches + secondary & tertiary capillary twigs inside crown
  const hornTargets: Array<[number, number, number]> = [
    [-0.31, 0.72, 0.23],
    [0.31, 0.71, 0.22],
    [-0.30, 0.70, -0.23],
    [0.30, 0.69, -0.22],
  ];

  hornTargets.forEach(([hx, hy, hz], idx) => {
    const base = new THREE.Vector3(hx * 0.24, 0.39, hz * 0.22);
    const mid = new THREE.Vector3(hx * 0.62, 0.56, hz * 0.60);
    const tip = new THREE.Vector3(hx, hy, hz);
    arterialParts.push(
      buildTaperedTube(
        [base, mid, tip].map((p) => clampInsideTooth(p, 0.24)),
        0.021,
        0.007,
        16,
        6,
      ),
    );

    // Secondary capillary branch curving medially beneath occlusal roof
    const secMid = new THREE.Vector3(hx * 0.48, 0.62, hz * 0.30);
    const secTip = new THREE.Vector3(hx * 0.22, 0.68, hz * 0.14);
    arterialParts.push(
      buildTaperedTube(
        [mid, secMid, secTip].map((p) => clampInsideTooth(p, 0.25)),
        0.013,
        0.0045,
        12,
        5,
      ),
    );

    // Tertiary delicate buccal/lingual sub-enamel capillary
    const tertMid = new THREE.Vector3(hx * 0.85, 0.60, hz * 0.86);
    const tertTip = new THREE.Vector3(
      hx * 0.96,
      0.52 + (idx % 2) * 0.04,
      hz * 0.92,
    );
    arterialParts.push(
      buildTaperedTube(
        [mid, tertMid, tertTip].map((p) => clampInsideTooth(p, 0.22)),
        0.011,
        0.004,
        10,
        5,
      ),
    );
  });

  // 5. Companion Coral-Orange Venules & Capillary Network (offset helically around arterioles)
  venularParts.push(
    buildTaperedTube(
      buildInternalPathPoints(true, Math.PI + 0.3, 0.025, new THREE.Vector3(-0.05, 0.38, -0.05)),
      0.011,
      0.025,
      26,
      7,
    ),
    buildTaperedTube(
      buildInternalPathPoints(false, Math.PI + 2.5, 0.024, new THREE.Vector3(0.06, 0.38, 0.05)),
      0.011,
      0.024,
      26,
      7,
    ),
    buildTaperedTube(
      [
        new THREE.Vector3(-0.18, 0.28, -0.04),
        new THREE.Vector3(-0.04, 0.39, -0.06),
        new THREE.Vector3(0.04, 0.40, 0.05),
        new THREE.Vector3(0.18, 0.28, 0.03),
      ].map((p) => clampInsideTooth(p, 0.24)),
      0.018,
      0.018,
      18,
      6,
    ),
  );

  hornTargets.forEach(([hx, hy, hz], idx) => {
    const start = new THREE.Vector3(hx * 0.22, 0.37, -hz * 0.16);
    const arc = new THREE.Vector3(hx * 0.68, 0.54, hz * 0.52);
    const end = new THREE.Vector3(hx * 0.94, hy - 0.05, hz * 0.88);
    venularParts.push(
      buildTaperedTube(
        [start, arc, end].map((p) => clampInsideTooth(p, 0.23)),
        0.016,
        0.005,
        14,
        6,
      ),
    );
    // Fine coral capillary loop toward occlusal center
    const loopEnd = new THREE.Vector3(
      hx * (idx % 2 === 0 ? 0.12 : 0.38),
      0.64,
      hz * 0.42,
    );
    venularParts.push(
      buildTaperedTube(
        [arc, new THREE.Vector3(hx * 0.44, 0.60, hz * 0.48), loopEnd].map((p) =>
          clampInsideTooth(p, 0.24),
        ),
        0.010,
        0.004,
        10,
        5,
      ),
    );
  });

  // Subtle fine radicular lateral vascular twigs strictly inside roots
  for (let i = 0; i < 4; i++) {
    const isM = i < 2;
    const t = i % 2 === 0 ? 0.42 : 0.68;
    const [cx, cy] = isM ? mesialRootCenter(t) : distalRootCenter(t);
    const sideZ = i % 2 === 0 ? 0.048 : -0.048;
    venularParts.push(
      buildTaperedTube(
        [
          new THREE.Vector3(cx, cy, 0),
          new THREE.Vector3(cx + (isM ? -0.02 : 0.02), cy + 0.05, sideZ * 0.6),
          new THREE.Vector3(cx + (isM ? -0.03 : 0.03), cy + 0.09, sideZ),
        ].map((p) => clampInsideTooth(p, 0.14)),
        0.009,
        0.0035,
        8,
        5,
      ),
    );
  }

  // 6. Delicate Internal Dental Nerve Pathways (Cyan-White Subodontoblastic Plexus)
  nerveParts.push(
    buildTaperedTube(
      buildInternalPathPoints(true, Math.PI * 0.55, 0.024, new THREE.Vector3(-0.06, 0.35, 0.06)),
      0.008,
      0.015,
      26,
      6,
    ),
    buildTaperedTube(
      buildInternalPathPoints(false, Math.PI * 1.55, 0.022, new THREE.Vector3(0.06, 0.35, -0.06)),
      0.008,
      0.015,
      26,
      6,
    ),
    buildTaperedTube(
      [
        new THREE.Vector3(-0.16, 0.30, 0.05),
        new THREE.Vector3(-0.04, 0.36, 0.02),
        new THREE.Vector3(0.05, 0.37, -0.03),
        new THREE.Vector3(0.16, 0.30, -0.05),
      ].map((p) => clampInsideTooth(p, 0.25)),
      0.012,
      0.012,
      16,
      6,
    ),
  );

  hornTargets.forEach(([hx, hy, hz]) => {
    const nRoot = new THREE.Vector3(hx * 0.18, 0.35, hz * 0.18);
    const nBend = new THREE.Vector3(hx * 0.58, 0.58, hz * 0.72);
    const nTip1 = new THREE.Vector3(hx * 1.02, hy + 0.01, hz * 0.96);
    const nTip2 = new THREE.Vector3(hx * 0.76, hy + 0.02, hz * 0.34);
    nerveParts.push(
      buildTaperedTube(
        [nRoot, nBend, nTip1].map((p) => clampInsideTooth(p, 0.20)),
        0.010,
        0.0036,
        14,
        5,
      ),
      buildTaperedTube(
        [nBend, new THREE.Vector3(hx * 0.68, 0.64, hz * 0.50), nTip2].map((p) =>
          clampInsideTooth(p, 0.21),
        ),
        0.007,
        0.0032,
        10,
        5,
      ),
    );
  });

  // Merge each anatomical tissue type into a single draw call for optimal performance
  const mergedArteries = mergeGeometries(arterialParts, false);
  const mergedVenules = mergeGeometries(venularParts, false);
  const mergedNerves = mergeGeometries(nerveParts, false);
  arterialParts.forEach((g) => g.dispose());
  venularParts.forEach((g) => g.dispose());
  nerveParts.forEach((g) => g.dispose());

  disposables.push(mergedArteries, mergedVenules, mergedNerves);

  const arteryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xe61c24),
    emissive: new THREE.Color(0x750a0d),
    emissiveIntensity: 0.72,
    roughness: 0.24,
    metalness: 0.08,
  });
  const venuleMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xff6b35),
    emissive: new THREE.Color(0x822508),
    emissiveIntensity: 0.68,
    roughness: 0.28,
    metalness: 0.06,
  });
  const nerveMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xc2f5ff),
    emissive: new THREE.Color(0x52d7ff),
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.05,
  });
  disposables.push(arteryMat, venuleMat, nerveMat);

  const arteryMesh = new THREE.Mesh(mergedArteries, arteryMat);
  arteryMesh.name = 'PulpalArterioles';
  arteryMesh.renderOrder = 0;

  const venuleMesh = new THREE.Mesh(mergedVenules, venuleMat);
  venuleMesh.name = 'CoralCapillaries';
  venuleMesh.renderOrder = 0;

  const nerveMesh = new THREE.Mesh(mergedNerves, nerveMat);
  nerveMesh.name = 'DentalNerves';
  nerveMesh.renderOrder = 0;

  rootGroup.add(arteryMesh, venuleMesh, nerveMesh);

  // Center vertically so the tooth pivots cleanly around its true visual centroid
  const box = new THREE.Box3().setFromObject(rootGroup);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  rootGroup.position.set(-center.x, -center.y, -center.z);

  const pivotGroup = new THREE.Group();
  pivotGroup.add(rootGroup);

  const boundingSphereRadius = Math.hypot(size.x, size.y, size.z) * 0.5;

  return {
    rootGroup: pivotGroup,
    boundingSphereRadius,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
