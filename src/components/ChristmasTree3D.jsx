import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ChristmasTree3D({ className = '' }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return undefined;
    }

    const PR = Math.min(window.devicePixelRatio || 1, 2);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(PR);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    /* ---------- seeded RNG ---------- */
    let seed = 11;
    function rnd() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    function R(a, b) {
      return a + rnd() * (b - a);
    }

    /* ---------- entorno para reflejos ---------- */
    const pm = new THREE.PMREMGenerator(renderer);
    const es = new THREE.Scene();
    es.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(50, 32, 16),
        new THREE.MeshBasicMaterial({ color: 0x0b1226, side: THREE.BackSide })
      )
    );
    function panel(c, intensity, x, y, z, w, h) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(c).multiplyScalar(intensity),
          side: THREE.DoubleSide,
        })
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      es.add(m);
    }
    panel(0xffb066, 5, -14, 8, 14, 10, 7);
    panel(0x6a9bff, 3, 16, 10, -8, 10, 6);
    panel(0xffffff, 2, 0, 18, 4, 12, 6);
    [0xff3030, 0x30ff60, 0x3080ff, 0xffd030, 0xff40c0].forEach((c, i) => {
      const a = i * 1.25;
      panel(c, 6, Math.cos(a) * 20, 2 + i * 2, Math.sin(a) * 20, 3, 3);
    });
    const envRT = pm.fromScene(es, 0.02);
    const env = envRT.texture;
    es.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });

    /* ---------- brillo (puntos aditivos) ---------- */
    function glow(pos, cols, sizes, phs, persp) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
      g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(cols), 3));
      g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(sizes), 1));
      g.setAttribute('aPhase', new THREE.BufferAttribute(new Float32Array(phs), 1));
      g.setAttribute('aOn', new THREE.BufferAttribute(new Float32Array(phs.length).fill(1), 1));
      const m = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPR: { value: PR },
          uScale: { value: 1 },
          uPersp: { value: persp ? 1 : 0 },
        },
        vertexShader:
          'attribute vec3 aColor;attribute float aSize;attribute float aPhase;attribute float aOn;uniform float uTime,uPR,uScale,uPersp;varying vec3 vC;varying float vB;void main(){vC=aColor;vB=aOn*(.7+.3*sin(uTime*3.+aPhase));vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPersp>.5?aSize*uScale/(-mv.z):aSize*uPR;}',
        fragmentShader:
          'varying vec3 vC;varying float vB;void main(){float r=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-r,0.),2.4);float c=pow(max(1.-r,0.),9.);gl_FragColor=vec4((vC*a+vec3(1.)*c*.7)*vB,a*vB);}',
      });
      return { pts: new THREE.Points(g, m), mat: m };
    }
    function cArr(arr, c) {
      arr.push(c.r, c.g, c.b);
    }

    /* ---------- ÁRBOL ---------- */
    const S = new THREE.Scene();
    S.environment = env;

    const cam = new THREE.PerspectiveCamera(32, 0.8, 0.1, 100);
    cam.position.set(0, 7.6, 26);
    cam.lookAt(0, 5, 0);

    S.add(new THREE.HemisphereLight(0x4a5f9a, 0x2a160c, 1.1));

    const key = new THREE.DirectionalLight(0xffdcae, 3.2);
    key.position.set(7, 11, 9);
    key.target.position.set(0, 5, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    const sc = key.shadow.camera;
    sc.left = -8;
    sc.right = 8;
    sc.top = 9;
    sc.bottom = -9;
    sc.near = 1;
    sc.far = 40;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    S.add(key, key.target);

    const rim = new THREE.DirectionalLight(0x8fb0ff, 1.8);
    rim.position.set(-8, 7, -9);
    S.add(rim);

    [
      [0xff3030, 2.2, 4, 2.4],
      [0x30ff70, -2.2, 5.5, 2],
      [0x3a80ff, 0.3, 7.5, 2.6],
      [0xffc040, 0, 1.2, 3.5],
    ].forEach((l) => {
      const p = new THREE.PointLight(l[0], 2.4, 8, 1);
      p.position.set(l[1], l[2], l[3]);
      S.add(p);
    });

    const G = new THREE.Group();
    S.add(G);

    function rad(y) {
      const f = Math.min(Math.max((y - 2) / 8.8, 0), 1);
      return 3.5 * Math.pow(1 - f, 0.95) + 0.12;
    }

    /* suelo y falda */
    const fc = document.createElement('canvas');
    fc.width = fc.height = 512;
    const fx = fc.getContext('2d');
    const fg = fx.createRadialGradient(256, 256, 0, 256, 256, 256);
    fg.addColorStop(0, '#3a2218');
    fg.addColorStop(0.55, '#24140e');
    fg.addColorStop(1, 'rgba(20,10,6,0)');
    fx.fillStyle = fg;
    fx.fillRect(0, 0, 512, 512);
    const ft = new THREE.CanvasTexture(fc);
    ft.colorSpace = THREE.SRGBColorSpace;
    const fl = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshStandardMaterial({ map: ft, transparent: true, roughness: 0.85 })
    );
    fl.rotation.x = -Math.PI / 2;
    fl.receiveShadow = true;
    S.add(fl);

    const sk = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 2.7, 0.08, 48),
      new THREE.MeshStandardMaterial({ color: 0x8a1c22, roughness: 0.95 })
    );
    sk.position.y = 0.04;
    sk.receiveShadow = true;
    G.add(sk);

    /* tronco y relleno */
    const tr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.4, 11, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b2415, roughness: 1 })
    );
    tr.position.y = 5.5;
    tr.castShadow = true;
    G.add(tr);

    const fill = new THREE.Mesh(
      new THREE.ConeGeometry(2.5, 8.6, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x06200f, roughness: 1 })
    );
    fill.position.y = 6.2;
    fill.castShadow = fill.receiveShadow = true;
    G.add(fill);

    /* agujas */
    const ng = new THREE.ConeGeometry(0.055, 1, 4, 1, true);
    ng.translate(0, 0.5, 0);
    const CAP = 40000;
    const nm = new THREE.InstancedMesh(
      ng,
      new THREE.MeshStandardMaterial({ roughness: 0.75, envMapIntensity: 0.35 }),
      CAP
    );
    nm.castShadow = nm.receiveShadow = true;

    const YA = new THREE.Vector3(0, 1, 0);
    const q = new THREE.Quaternion();
    const m4 = new THREE.Matrix4();
    const pv = new THREE.Vector3();
    const dv = new THREE.Vector3();
    const sv = new THREE.Vector3();
    const col = new THREE.Color();
    let idx = 0;

    function needle(px, py, pz, dx, dy, dz, len, t) {
      if (idx >= CAP) return;
      dv.set(dx, dy, dz).normalize();
      q.setFromUnitVectors(YA, dv);
      pv.set(px, py, pz);
      sv.set(1, len, 1);
      m4.compose(pv, q, sv);
      nm.setMatrixAt(idx, m4);
      col.setHSL(0.34 + R(-0.025, 0.02), R(0.45, 0.7), R(0.065, 0.13) + t * 0.06 + Math.max(dv.y, 0) * 0.04);
      nm.setColorAt(idx, col);
      idx++;
    }

    const NL = 22;
    const tips = [];
    const spots = [];
    for (let j = 0; j < NL; j++) {
      const y = 2 + j * 0.39;
      const r = rad(y);
      const n = Math.round(6 + r * 3.4);
      const off = rnd() * 6.28;
      for (let b = 0; b < n; b++) {
        const th = off + (b / n) * 6.283 + R(-0.15, 0.15);
        const dx = Math.cos(th);
        const dz = Math.sin(th);
        const L = r * R(0.9, 1.08);
        const dr = R(0.16, 0.3);
        const ns = Math.max(4, Math.round(L * 7));
        for (let s = 0; s < ns; s++) {
          const t = (s + 1) / ns;
          const px = dx * L * t;
          const pz = dz * L * t;
          const py = y - dr * L * t * t;
          const dy = -1.4 * dr * t;
          for (let k = 0; k < 7; k++) {
            const a = R(-0.9, 0.9);
            needle(
              px + R(-0.05, 0.05),
              py + R(-0.05, 0.05),
              pz + R(-0.05, 0.05),
              dx * 0.85 - dz * a,
              dy * 0.85 + R(-0.5, 0.45),
              dz * 0.85 + dx * a,
              R(0.55, 0.9) * (1.05 - 0.35 * t),
              t
            );
          }
          if (t > 0.4 && rnd() < 0.045) spots.push([px + dx * 0.1, py - 0.12, pz + dz * 0.1]);
        }
        tips.push({ x: dx * L, y: y - dr * L, z: dz * L, j });
      }
    }
    for (let i = 0; i < 80; i++) {
      const ta = rnd() * 6.28;
      const tl = R(0, 0.35);
      const ty = R(10.1, 10.9);
      needle(
        Math.cos(ta) * tl * 0.4,
        ty - 0.6,
        Math.sin(ta) * tl * 0.4,
        Math.cos(ta) * 0.35,
        1,
        Math.sin(ta) * 0.35,
        R(0.5, 0.85),
        0.5
      );
    }
    nm.count = idx;
    nm.instanceMatrix.needsUpdate = true;
    if (nm.instanceColor) nm.instanceColor.needsUpdate = true;
    G.add(nm);

    /* pelotitas */
    const sg = new THREE.SphereGeometry(1, 24, 18);
    const cg = new THREE.CylinderGeometry(0.22, 0.3, 0.3, 12);
    const om = [
      [0xd01818, 1, 0.12],
      [0xe0b030, 1, 0.14],
      [0x1f55d0, 1, 0.12],
      [0xcfd6e0, 1, 0.1],
      [0x8a2fb0, 1, 0.15],
      [0xd01818, 0.3, 0.45],
    ].map(
      (a) =>
        new THREE.MeshStandardMaterial({
          color: a[0],
          metalness: a[1],
          roughness: a[2],
          envMapIntensity: 1.3,
        })
    );
    const capm = new THREE.MeshStandardMaterial({ color: 0xd9b43a, metalness: 1, roughness: 0.25 });
    tips.forEach((p) => {
      if (p.j < 1 || p.j > NL - 4 || rnd() > 0.22) return;
      const sz = 0.42 - 0.18 * (p.j / NL) + R(-0.03, 0.03);
      const o = new THREE.Mesh(sg, om[Math.floor(rnd() * om.length)]);
      o.scale.setScalar(sz);
      o.position.set(p.x * 0.96, p.y - sz - 0.1, p.z * 0.96);
      o.castShadow = true;
      G.add(o);
      const c = new THREE.Mesh(cg, capm);
      c.scale.setScalar(sz * 0.9);
      c.position.set(p.x * 0.96, p.y - 0.1 + 0.02, p.z * 0.96);
      G.add(c);
    });

    /* guirnaldas de cuentas */
    function strand(turns, ph, rs, color, sz, rough) {
      const N = 650;
      const bm = new THREE.InstancedMesh(
        new THREE.SphereGeometry(sz, 10, 8),
        new THREE.MeshStandardMaterial({
          color,
          metalness: 1,
          roughness: rough,
          envMapIntensity: 1.3,
        }),
        N
      );
      for (let i = 0; i < N; i++) {
        const u = i / N;
        const ang = u * turns * 6.283 + ph;
        const yy = 10.2 - u * 7.9 - 0.16 * Math.abs(Math.sin(ang * 1.25));
        const rr = rad(yy) * rs + 0.06;
        m4.makeTranslation(Math.cos(ang) * rr, yy, Math.sin(ang) * rr);
        bm.setMatrixAt(i, m4);
      }
      bm.instanceMatrix.needsUpdate = true;
      bm.castShadow = true;
      G.add(bm);
    }
    strand(6.5, 0, 0.97, 0xe9b824, 0.065, 0.22);
    strand(6.5, 3.14, 0.93, 0xcc1f2a, 0.07, 0.18);

    /* lucecitas del árbol */
    const pal = [0xff3b30, 0xffcc33, 0x3aa0ff, 0x4be07a, 0xff5fb8];
    const lp = [];
    const lc = [];
    const ls = [];
    const lph = [];
    const lightSpots = spots.slice(0, 130);
    const lb = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.07, 10, 8),
      new THREE.MeshBasicMaterial(),
      lightSpots.length
    );
    lightSpots.forEach((p, i) => {
      const c = new THREE.Color(pal[i % 5]);
      lp.push(p[0], p[1], p[2]);
      cArr(lc, c);
      ls.push(0.5);
      lph.push(rnd() * 6.28);
      m4.makeTranslation(p[0], p[1], p[2]);
      lb.setMatrixAt(i, m4);
      lb.setColorAt(i, c.clone().multiplyScalar(1.6));
    });
    lb.instanceMatrix.needsUpdate = true;
    if (lb.instanceColor) lb.instanceColor.needsUpdate = true;
    G.add(lb);
    const tg = glow(lp, lc, ls, lph, true);
    G.add(tg.pts);

    /* estrella */
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const aa = Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? 0.34 : 0.8;
      const sx = Math.cos(aa) * rr;
      const sy = Math.sin(aa) * rr;
      if (i) sh.lineTo(sx, sy);
      else sh.moveTo(sx, sy);
    }
    sh.closePath();
    const sgm = new THREE.ExtrudeGeometry(sh, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    sgm.translate(0, 0, -0.09);
    const star = new THREE.Mesh(
      sgm,
      new THREE.MeshStandardMaterial({
        color: 0xf2c030,
        metalness: 1,
        roughness: 0.25,
        emissive: 0xffa800,
        emissiveIntensity: 0.65,
      })
    );
    star.position.y = 10.95;
    star.castShadow = true;
    G.add(star);
    const sgl = glow([0, 10.95, 0.2], [1, 0.85, 0.4], [3.4], [0], true);
    G.add(sgl.pts);

    /* regalos 3D al pie del árbol */
    function paper(base, pat, fgc) {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x = c.getContext('2d');
      x.fillStyle = base;
      x.fillRect(0, 0, 256, 256);
      x.fillStyle = fgc;
      let rw = 0;
      if (pat === 0) {
        for (let xx = 0; xx < 256; xx += 32) x.fillRect(xx, 0, 12, 256);
      } else if (pat === 1) {
        for (let yy = 16; yy < 256; yy += 32, rw++) {
          for (let xx = 16 + (rw % 2 ? 16 : 0); xx < 256; xx += 32) {
            x.beginPath();
            x.arc(xx, yy, 6, 0, 6.283);
            x.fill();
          }
        }
      } else {
        x.font = '28px serif';
        x.textAlign = 'center';
        for (let yy = 30; yy < 256; yy += 48, rw++) {
          for (let xx = 24 + (rw % 2 ? 24 : 0); xx < 256; xx += 48) {
            x.fillText('\u2726', xx, yy);
          }
        }
      }
      const d = x.getImageData(0, 0, 256, 256);
      const p = d.data;
      for (let i = 0; i < p.length; i += 4) {
        const nn = (Math.random() - 0.5) * 14;
        p[i] += nn;
        p[i + 1] += nn;
        p[i + 2] += nn;
      }
      x.putImageData(d, 0, 0);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    }

    function bow(m) {
      const g = new THREE.Group();
      for (let k = 0; k < 5; k++) {
        const l = new THREE.Group();
        l.rotation.y = (k * 6.283) / 5;
        const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 10, 20), m);
        t.position.set(0.2, 0.16, 0);
        t.scale.set(1, 1.25, 0.7);
        t.rotation.z = 0.25;
        t.castShadow = true;
        l.add(t);
        g.add(l);
      }
      const kn = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), m);
      kn.position.y = 0.08;
      g.add(kn);
      return g;
    }

    function gift(w, h, d, tex, rc, x, z, ry) {
      const g = new THREE.Group();
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.05 })
      );
      b.castShadow = b.receiveShadow = true;
      b.position.y = h / 2;
      g.add(b);
      const rm = new THREE.MeshStandardMaterial({
        color: rc,
        roughness: 0.28,
        metalness: 0.55,
        envMapIntensity: 1.2,
      });
      const r1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, h + 0.03, 0.22), rm);
      const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, h + 0.03, d + 0.03), rm);
      r1.position.y = r2.position.y = h / 2;
      r1.castShadow = r2.castShadow = true;
      g.add(r1, r2);
      const bw = bow(rm);
      bw.position.y = h + 0.015;
      g.add(bw);
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      G.add(g);
    }

    gift(1.8, 1.3, 1.8, paper('#b3161c', 0, '#e8c34a'), 0xe9c050, -3.1, 2.2, 0.4);
    gift(1.4, 1, 1.4, paper('#1b6b3b', 1, '#f4f0e0'), 0xd9242c, 3, 2.5, -0.5);
    gift(1.1, 0.8, 1.1, paper('#2552b8', 2, '#e6ecf7'), 0xe4e8ee, 0.2, 3.7, 0.7);

    /* ---------- tamaño responsivo ---------- */
    let stageHeight = 400;
    function updateSize() {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      stageHeight = h;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);

    /* ---------- pausa fuera de pantalla ---------- */
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(stage);

    /* ---------- interacción y loop ---------- */
    let rotY = 0;
    let drag = false;
    let lx = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let rafId = 0;

    const onPointerDown = (e) => {
      drag = true;
      lx = e.clientX;
      stage.style.cursor = 'grabbing';
    };
    const onPointerMove = (e) => {
      if (!drag) return;
      rotY += (e.clientX - lx) * 0.01;
      lx = e.clientX;
    };
    const onPointerUp = () => {
      drag = false;
      stage.style.cursor = 'grab';
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    function frame(now) {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!isVisible) return;

      if (!still) {
        elapsed += dt;
        if (!drag) rotY += dt * 0.18;
      }
      G.rotation.y = rotY;

      const us = (stageHeight * PR) / (2 * Math.tan((cam.fov * Math.PI) / 360));
      tg.mat.uniforms.uScale.value = us;
      tg.mat.uniforms.uTime.value = elapsed;
      sgl.mat.uniforms.uScale.value = us;
      sgl.mat.uniforms.uTime.value = elapsed;

      renderer.render(S, cam);
    }
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      S.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((mat) => {
            if (mat.map) mat.map.dispose();
            mat.dispose();
          });
        }
      });
      envRT.dispose();
      pm.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="flex aspect-[4/5] w-full max-w-[380px] items-center justify-center rounded-2xl border border-white/10 bg-black/20 p-6 text-center text-xs text-amber-100/75">
        Tu navegador no tiene WebGL activado para mostrar el arbolito 3D.
      </div>
    );
  }

  return (
    <div className={`flex w-full flex-col items-center ${className}`}>
      <div
        ref={stageRef}
        className="relative aspect-[4/5] w-full max-w-[380px] cursor-grab select-none touch-pan-y"
        aria-label="Árbol de Navidad 3D interactivo: arrastrá para girarlo"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
      <p className="-mt-2 text-[11px] font-medium tracking-wide text-amber-100/65">
        Arrastrá el árbol para girarlo en 3D
      </p>
    </div>
  );
}
