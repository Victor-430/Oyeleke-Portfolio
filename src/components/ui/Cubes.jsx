'use client';

import { useEffect, useRef } from 'react';

import './Cubes.css';

const VERTEX = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUv;
in vec2 aCenter;
in vec4 aRotation;
in vec2 aState;
uniform mat4 uProjection;
uniform float uSize;
out vec3 vNormal;
out vec2 vUv;
out float vFlash;

vec3 turn(vec4 q, vec3 v) {
  return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

void main() {
  vec3 local = turn(aRotation, aPosition * uSize * aState.y);
  vNormal = turn(aRotation, aNormal);
  vUv = aUv;
  vFlash = aState.x;
  gl_Position = uProjection * vec4(vec3(aCenter, 0.0) + local, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vUv;
in float vFlash;
uniform vec3 uFace;
uniform vec3 uEdge;
uniform vec3 uRipple;
uniform vec3 uLight;
uniform float uShading;
uniform float uEdgeWidth;
uniform float uStyle;
uniform float uMarks;
uniform float uOpacity;
out vec4 outColor;

void main() {
  vec2 span = max(fwidth(vUv), vec2(0.00001));
  vec2 border = min(vUv, 1.0 - vUv) / span;
  bool vertical = border.x < border.y;
  float distance = min(border.x, border.y);
  float halfWidth = uEdgeWidth * 0.5;
  float cover = 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, distance);
  float along = vertical ? vUv.y : vUv.x;
  float phase = along * uMarks;
  float step = max(vertical ? span.y : span.x, 0.00001) * uMarks;
  float offset = abs(fract(phase + 0.5) - 0.5);
  if (uStyle > 0.5 && uStyle < 1.5) {
    cover *= 1.0 - smoothstep(0.25 - step, 0.25 + step, offset);
  } else if (uStyle > 1.5 && uStyle < 2.5) {
    float radius = max(uEdgeWidth * 0.9, 1.0);
    float dot = length(vec2(offset / step, distance));
    cover = 1.0 - smoothstep(radius - 0.75, radius + 0.75, dot);
  } else if (uStyle > 2.5) {
    cover = 0.0;
  }
  vec3 normal = normalize(vNormal);
  cover *= smoothstep(0.06, 0.28, abs(normal.z));
  float side = clamp(1.0 - normal.z, 0.0, 1.0);
  float toward = clamp(0.6 + 0.6 * dot(normalize(normal.xy + vec2(0.00001)), normalize(uLight.xy)), 0.0, 1.0);
  vec3 face = mix(uFace, uEdge, side * mix(0.12, 0.42, toward) * uShading);
  face = mix(face, uRipple, vFlash * 0.22);
  vec3 edge = mix(uEdge, uRipple, vFlash);
  vec3 color = mix(face, edge, cover);
  float alpha = mix(uOpacity, 1.0, cover);
  outColor = vec4(color * alpha, alpha);
}`;

const FACES = [
  [0, 0, 1, 1, 0, 0, 0, 1, 0],
  [0, 0, -1, -1, 0, 0, 0, 1, 0],
  [1, 0, 0, 0, 0, -1, 0, 1, 0],
  [-1, 0, 0, 0, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 0, 0, 0, -1],
  [0, -1, 0, 1, 0, 0, 0, 0, 1]
];

const LIGHT_LEN = Math.hypot(-0.42, 0.55, 0.72);
const LIGHT_X = -0.42 / LIGHT_LEN;
const LIGHT_Y = 0.55 / LIGHT_LEN;
const LIGHT_Z = 0.72 / LIGHT_LEN;

const buildCube = () => {
  const vertices = [];
  const indices = [];
  FACES.forEach(([nx, ny, nz, ux, uy, uz, vx, vy, vz], face) => {
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ].forEach(([u, v]) => {
      vertices.push(
        nx * 0.5 + (u - 0.5) * ux + (v - 0.5) * vx,
        ny * 0.5 + (u - 0.5) * uy + (v - 0.5) * vy,
        nz * 0.5 + (u - 0.5) * uz + (v - 0.5) * vz,
        nx,
        ny,
        nz,
        u,
        v
      );
    });
    const base = face * 4;
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  });
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
};

const STYLES = { solid: 0, dashed: 1, dotted: 2, none: 3 };
const INTRO_SECONDS = 0.65;
const INTRO_STAGGER = 0.3;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
};

const link = gl => {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  ['aPosition', 'aNormal', 'aUv', 'aCenter', 'aRotation', 'aState'].forEach((name, index) =>
    gl.bindAttribLocation(program, index, name)
  );
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};

const toRotation = (rx, ry, out) => {
  const angle = Math.hypot(rx, ry);
  if (angle < 0.000001) {
    out[0] = 0;
    out[1] = 0;
    out[2] = 0;
    out[3] = 1;
    return;
  }
  const s = Math.sin(angle / 2) / angle;
  out[0] = rx * s;
  out[1] = ry * s;
  out[2] = 0;
  out[3] = Math.cos(angle / 2);
};

const multiply = (a, b, out, offset) => {
  const ax = a[0];
  const ay = a[1];
  const az = a[2];
  const aw = a[3];
  const bx = b[0];
  const by = b[1];
  const bz = b[2];
  const bw = b[3];
  out[offset] = aw * bx + ax * bw + ay * bz - az * by;
  out[offset + 1] = aw * by - ax * bz + ay * bw + az * bx;
  out[offset + 2] = aw * bz + ax * by - ay * bx + az * bw;
  out[offset + 3] = aw * bw - ax * bx - ay * by - az * bz;
};

const writeProjection = (out, width, height, scale, perspective) => {
  const halfWidth = width / 2 / scale;
  const halfHeight = height / 2 / scale;
  const depth = Math.max(halfWidth, halfHeight) * 4 + 4;
  out.fill(0);
  if (perspective <= 0.001) {
    out[0] = 1 / halfWidth;
    out[5] = 1 / halfHeight;
    out[10] = -1 / depth;
    out[15] = 1;
    return;
  }
  const fov = ((8 + perspective * 52) * Math.PI) / 180;
  const f = 1 / Math.tan(fov / 2);
  const distance = halfHeight * f;
  const near = Math.max(0.1, distance - depth);
  const far = distance + depth;
  const aspect = halfWidth / halfHeight;
  const rangeInv = 1 / (near - far);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * rangeInv;
  out[11] = -1;
  out[14] = 2 * far * near * rangeInv - (far + near) * rangeInv * distance;
  out[15] = distance;
};

export const Cubes = ({
  gridSize = 10,
  // Added for the portfolio: fill wide/tall viewports edge-to-edge when used as a background.
  cover = false,
  gap = 0.18,
  faceColor = '#120F17',
  edgeColor = '#ffffff',
  edgeWidth = 1,
  edgeStyle = 'solid',
  faceOpacity = 1,
  shading = 0.6,
  maxAngle = 45,
  radius = 3,
  speed = 1,
  bounce = 0.4,
  brush = 1,
  perspective = 0,
  autoAnimate = true,
  rippleOnClick = true,
  rippleColor = '#ffffff',
  rippleSpeed = 1,
  intro = true,
  paused = false,
  dpr,
  className = '',
  ...rest
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const settings = {
    gridSize: Math.round(clamp(gridSize, 1, 40)),
    cover: Boolean(cover),
    gap: clamp(gap, 0, 0.9),
    faceColor: String(faceColor),
    edgeColor: String(edgeColor),
    edgeWidth: Math.max(0, edgeWidth),
    edgeStyle,
    faceOpacity: clamp(faceOpacity, 0, 1),
    shading: Math.max(0, shading),
    maxAngle,
    radius: Math.max(0.5, radius),
    speed: Math.max(0.05, speed),
    bounce: clamp(bounce, 0, 1),
    brush: Math.max(0, brush),
    perspective: clamp(perspective, 0, 1),
    autoAnimate,
    rippleOnClick,
    rippleColor: String(rippleColor),
    rippleSpeed: Math.max(0.05, rippleSpeed),
    intro,
    paused,
    dpr
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      depth: true,
      stencil: false,
      powerPreference: 'high-performance'
    });
    if (!container || !canvas || !gl) return undefined;
    const shader = link(gl);
    if (!shader) return undefined;

    const cube = buildCube();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, cube.vertices, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, cube.indices, gl.STATIC_DRAW);
    const instanceBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    [
      [3, 2, 0],
      [4, 4, 8],
      [5, 2, 24]
    ].forEach(([location, size, offset]) => {
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 32, offset);
      gl.vertexAttribDivisor(location, 1);
    });

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const colorCache = new Map();
    const toRgb = value => {
      if (colorCache.has(value)) return colorCache.get(value);
      let rgb = [1, 1, 1];
      if (probe) {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = '#ffffff';
        probe.fillStyle = value;
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
        rgb = [r / 255, g / 255, b / 255];
      }
      colorCache.set(value, rgb);
      return rgb;
    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const view = { left: 0, top: 0, width: 1, height: 1, ratio: 1, scale: 1 };
    const pointer = { x: 0, y: 0, inside: false, moved: 0 };
    const cursor = { x: 0, y: 0, vx: 0, vy: 0, weight: 0, primed: false };
    const grid = { cols: 0, rows: 0, count: 0 };
    let cellX = new Float32Array(0);
    let cellY = new Float32Array(0);
    let rx = new Float32Array(0);
    let ry = new Float32Array(0);
    let wx = new Float32Array(0);
    let wy = new Float32Array(0);
    let glow = new Float32Array(0);
    const rings = [];
    let delays = new Float32Array(0);
    let instances = new Float32Array(0);
    const projMatrix = new Float32Array(16);
    const projKey = { width: 0, height: 0, scale: 0, perspective: -1 };
    const tiltQuat = new Float32Array(4);
    const turnQuat = new Float32Array(4);
    let clock = 0;
    let introClock = settingsRef.current.intro && !reduce ? 0 : 99;
    let raf = 0;
    let last = 0;
    let visible = true;

    const allocate = (cols, rows) => {
      if (grid.cols === cols && grid.rows === rows) return;
      grid.cols = cols;
      grid.rows = rows;
      grid.count = cols * rows;
      cellX = new Float32Array(grid.count);
      cellY = new Float32Array(grid.count);
      rx = new Float32Array(grid.count);
      ry = new Float32Array(grid.count);
      wx = new Float32Array(grid.count);
      wy = new Float32Array(grid.count);
      glow = new Float32Array(grid.count);
      delays = new Float32Array(grid.count);
      instances = new Float32Array(grid.count * 8);
      const centerX = (cols - 1) / 2;
      const centerY = (rows - 1) / 2;
      const maxSpan = Math.max(1, Math.hypot(centerX, centerY));
      for (let i = 0; i < grid.count; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        cellX[i] = col - centerX;
        cellY[i] = centerY - row;
        delays[i] = Math.hypot(col - centerX, row - centerY) / maxSpan;
      }
      // Allocate the GPU instance buffer once per grid size; update in-place each frame.
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);
    };

    const targetDims = s => {
      if (!s.cover) return [s.gridSize, s.gridSize];
      const cols = Math.round(clamp(Math.ceil(view.width / Math.max(1, view.scale)) + 1, s.gridSize, 48));
      const rows = Math.round(clamp(Math.ceil(view.height / Math.max(1, view.scale)) + 1, s.gridSize, 48));
      return [cols, rows];
    };

    const toWorldX = x => (x - view.width / 2) / view.scale;
    const toWorldY = y => (view.height / 2 - y) / view.scale;

    const ripple = (x, y) => {
      const s = settingsRef.current;
      if (!s.rippleOnClick || reduce) return;
      rings.push({ x: toWorldX(x), y: toWorldY(y), born: clock });
      if (rings.length > 6) rings.shift();
      wake();
    };

    const render = () => {
      const s = settingsRef.current;
      const width = canvas.width;
      const height = canvas.height;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!grid.count) return;

      if (
        projKey.width !== view.width ||
        projKey.height !== view.height ||
        projKey.scale !== view.scale ||
        projKey.perspective !== s.perspective
      ) {
        writeProjection(projMatrix, view.width, view.height, view.scale, s.perspective);
        projKey.width = view.width;
        projKey.height = view.height;
        projKey.scale = view.scale;
        projKey.perspective = s.perspective;
      }

      gl.useProgram(shader.program);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
      const u = shader.uniforms;
      gl.uniformMatrix4fv(u.uProjection, false, projMatrix);
      gl.uniform1f(u.uSize, 1 - s.gap);
      gl.uniform3fv(u.uFace, toRgb(s.faceColor));
      gl.uniform3fv(u.uEdge, toRgb(s.edgeColor));
      gl.uniform3fv(u.uRipple, toRgb(s.rippleColor));
      gl.uniform3f(u.uLight, LIGHT_X, LIGHT_Y, LIGHT_Z);
      gl.uniform1f(u.uShading, s.shading);
      gl.uniform1f(u.uEdgeWidth, s.edgeWidth * view.ratio);
      gl.uniform1f(u.uStyle, STYLES[s.edgeStyle] ?? 0);
      const cubePixels = (1 - s.gap) * view.scale;
      const spacing = s.edgeStyle === 'dotted' ? Math.max(4, s.edgeWidth * 4) : Math.max(6, s.edgeWidth * 6);
      gl.uniform1f(u.uMarks, Math.max(1, Math.round(cubePixels / spacing)));
      gl.uniform1f(u.uOpacity, s.faceOpacity);

      if (s.faceOpacity >= 0.999) {
        gl.depthMask(true);
        gl.cullFace(gl.BACK);
        gl.drawElementsInstanced(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0, grid.count);
      } else {
        gl.depthMask(false);
        gl.cullFace(gl.FRONT);
        gl.drawElementsInstanced(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0, grid.count);
        gl.cullFace(gl.BACK);
        gl.drawElementsInstanced(gl.TRIANGLES, 36, gl.UNSIGNED_SHORT, 0, grid.count);
        gl.depthMask(true);
      }
    };

    const step = dt => {
      const s = settingsRef.current;
      const [cols, rows] = targetDims(s);
      allocate(cols, rows);
      clock += dt;
      if (introClock < 99) introClock += dt;

      const live = s.autoAnimate && !reduce && (!pointer.inside || clock - pointer.moved > 3);
      let goalX = cursor.x;
      let goalY = cursor.y;
      let engaged = false;
      if (pointer.inside && clock - pointer.moved <= 3) {
        goalX = toWorldX(pointer.x);
        goalY = toWorldY(pointer.y);
        engaged = true;
      } else if (live) {
        goalX = Math.sin(clock * 0.37) * (grid.cols * 0.42) * Math.cos(clock * 0.11);
        goalY = Math.sin(clock * 0.53 + 1.2) * (grid.rows * 0.42);
        engaged = true;
      }
      if (!cursor.primed && engaged) {
        cursor.x = goalX;
        cursor.y = goalY;
        cursor.primed = true;
      }
      const follow = 1 - Math.exp(-dt * 18);
      const prevX = cursor.x;
      const prevY = cursor.y;
      cursor.x += (goalX - cursor.x) * follow;
      cursor.y += (goalY - cursor.y) * follow;
      const blend = 1 - Math.exp(-dt * 10);
      cursor.vx += ((cursor.x - prevX) / Math.max(dt, 0.001) - cursor.vx) * blend;
      cursor.vy += ((cursor.y - prevY) / Math.max(dt, 0.001) - cursor.vy) * blend;
      cursor.weight += ((engaged ? 1 : 0) - cursor.weight) * (1 - Math.exp(-dt * (engaged ? 6 : 2.5)));

      const stiffness = 160 * s.speed * s.speed;
      const damping = 2 * (1 - 0.82 * s.bounce) * Math.sqrt(stiffness);
      const maxAngle = (s.maxAngle * Math.PI) / 180;
      const lift = 0.8;
      const travel = 8 * s.rippleSpeed;
      const fade = Math.exp(-dt * 3.2);
      const span = Math.max(grid.cols, grid.rows);
      const reachLimit = Math.hypot(grid.cols, grid.rows) + 2;
      for (let k = rings.length - 1; k >= 0; k--) {
        if ((clock - rings[k].born) * travel > reachLimit) rings.splice(k, 1);
      }
      const speedNow = Math.hypot(cursor.vx, cursor.vy);
      const sweepX = speedNow > 0.0001 ? -cursor.vy / speedNow : 0;
      const sweepY = speedNow > 0.0001 ? cursor.vx / speedNow : 0;
      const sweep = reduce ? 0 : Math.min(speedNow, 40) * s.brush * 1.6;
      const inIntro = introClock < 99;
      let moving = false;

      for (let i = 0; i < grid.count; i++) {
        const cx = cellX[i];
        const cy = cellY[i];
        const dx = cx - cursor.x;
        const dy = cy - cursor.y;
        const distance = Math.hypot(dx, dy);
        const t = distance / s.radius;
        const falloff = t < 1 ? (1 - t * t) * (1 - t * t) * cursor.weight : 0;
        let targetX = 0;
        let targetY = 0;
        if (falloff > 0 && distance > 0.0001) {
          const tilt = maxAngle * falloff * (distance / Math.hypot(distance, lift));
          targetX = (dy / distance) * tilt;
          targetY = (-dx / distance) * tilt;
        }
        if (falloff > 0 && sweep > 0) {
          wx[i] += sweepX * sweep * falloff * dt * 4;
          wy[i] += sweepY * sweep * falloff * dt * 4;
        }
        glow[i] *= fade;
        for (let k = 0; k < rings.length; k++) {
          const ring = rings[k];
          const ox = cx - ring.x;
          const oy = cy - ring.y;
          const reach = Math.hypot(ox, oy);
          const now = (clock - ring.born) * travel;
          if (reach > now || reach <= now - travel * dt || reach < 0.0001) continue;
          const strength = Math.exp(-reach / (span * 0.8));
          wx[i] -= (oy / reach) * 13 * strength;
          wy[i] += (ox / reach) * 13 * strength;
          glow[i] = Math.max(glow[i], strength);
        }
        if (glow[i] > 0.01) moving = true;
        if (reduce) {
          rx[i] = targetX;
          ry[i] = targetY;
          wx[i] = 0;
          wy[i] = 0;
        } else {
          wx[i] += (stiffness * (targetX - rx[i]) - damping * wx[i]) * dt;
          wy[i] += (stiffness * (targetY - ry[i]) - damping * wy[i]) * dt;
          rx[i] += wx[i] * dt;
          ry[i] += wy[i] * dt;
        }
        if (
          Math.abs(targetX - rx[i]) + Math.abs(targetY - ry[i]) > 0.0005 ||
          Math.abs(wx[i]) + Math.abs(wy[i]) > 0.0005
        ) {
          moving = true;
        }

        let grow = 1;
        let tumble = 0;
        if (inIntro) {
          const local = clamp((introClock - delays[i] * INTRO_STAGGER) / INTRO_SECONDS, 0, 1);
          const eased = 1 - Math.pow(1 - local, 3);
          grow = eased;
          tumble = (1 - eased) * (Math.PI / 2);
          if (local < 1) moving = true;
        }

        toRotation(rx[i], ry[i], tiltQuat);
        const base = i * 8;
        instances[base] = cx;
        instances[base + 1] = cy;
        if (tumble > 0.000001) {
          turnQuat[0] = Math.sin(tumble / 2);
          turnQuat[1] = 0;
          turnQuat[2] = 0;
          turnQuat[3] = Math.cos(tumble / 2);
          multiply(tiltQuat, turnQuat, instances, base + 2);
        } else {
          instances[base + 2] = tiltQuat[0];
          instances[base + 3] = tiltQuat[1];
          instances[base + 4] = tiltQuat[2];
          instances[base + 5] = tiltQuat[3];
        }
        instances[base + 6] = glow[i];
        instances[base + 7] = grow;
      }
      if (introClock >= INTRO_SECONDS + INTRO_STAGGER + 0.05 && introClock < 99) introClock = 99;
      return (
        moving ||
        live ||
        rings.length > 0 ||
        (engaged && speedNow > 0.01) ||
        Math.abs((engaged ? 1 : 0) - cursor.weight) > 0.002
      );
    };

    const frame = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = settingsRef.current;
      // Throttle idle autoAnimate waves to ~30fps to save GPU/battery; stay full rate when interacting.
      const interactive =
        introClock < 99 ||
        rings.length > 0 ||
        (pointer.inside && clock - pointer.moved <= 3);
      if (!interactive && last && now - last < 32) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const active = s.paused ? false : step(dt);
      render();
      if (active) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const syncBounds = () => {
      const rect = container.getBoundingClientRect();
      view.left = rect.left;
      view.top = rect.top;
      return rect;
    };

    const resize = () => {
      const s = settingsRef.current;
      const rect = syncBounds();
      const width = Math.max(1, rect.width || container.clientWidth);
      const height = Math.max(1, rect.height || container.clientHeight);
      const ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(width * ratio));
      const nextH = Math.max(1, Math.round(height * ratio));
      const sameBuffer = canvas.width === nextW && canvas.height === nextH;
      view.ratio = ratio;
      view.width = width;
      view.height = height;
      view.scale = s.cover ? Math.min(width, height) / s.gridSize : Math.min(width, height) / (s.gridSize + 0.9);
      // Avoid clearing and reallocating the WebGL drawing buffer when dimensions have not changed.
      if (!sameBuffer) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      const [cols, rows] = targetDims(s);
      const reallocated = grid.cols !== cols || grid.rows !== rows;
      allocate(cols, rows);
      if (!sameBuffer || reallocated) {
        step(0);
        render();
        last = 0;
      }
      wake();
    };

    const onPointerMove = event => {
      pointer.x = event.clientX - view.left;
      pointer.y = event.clientY - view.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= view.width && pointer.y <= view.height;
      if (pointer.inside) pointer.moved = clock;
      wake();
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      wake();
    };

    const onPointerDown = event => {
      const x = event.clientX - view.left;
      const y = event.clientY - view.top;
      if (x >= 0 && y >= 0 && x <= view.width && y <= view.height) {
        ripple(x, y);
      }
    };

    const onScroll = () => {
      syncBounds();
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    intersection.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    resize();

    let lastSize = settingsRef.current.gridSize;
    let lastCover = settingsRef.current.cover;
    let lastDpr = settingsRef.current.dpr;
    wakeRef.current = () => {
      const s = settingsRef.current;
      if (s.gridSize !== lastSize || s.cover !== lastCover || s.dpr !== lastDpr) {
        lastSize = s.gridSize;
        lastCover = s.cover;
        lastDpr = s.dpr;
        resize();
        return;
      }
      if (!raf) {
        step(0);
        render();
      }
      wake();
    };

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteBuffer(instanceBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(shader.program);
    };
  }, []);

  useEffect(() => {
    wakeRef.current?.();
  });

  return (
    <div ref={containerRef} className={`cubes-container${className ? ` ${className}` : ''}`} {...rest}>
      <canvas ref={canvasRef} className="cubes-canvas" aria-hidden="true" />
    </div>
  );
};

export default Cubes;
