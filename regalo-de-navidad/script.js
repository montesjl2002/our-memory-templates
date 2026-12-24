"use strict";
//Texto, colores y fecha de desbloqueo reemplazables. Para cambiar la música, reemplaza el archivo "musica.mp3" en la misma carpeta y pon la ruta en MUSIC_URL.
const GIFTS = [
  {
    title: "Primavera",
    color: 0x6f9e7a,
    ribbon: 0xf2d7d9,
    text: "Contigo, hasta los días más sencillos encuentran la forma de florecer. Eres esa pequeña luz que convierte cualquier comienzo en algo bonito.",
  },
  {
    title: "Verano",
    color: 0xc08a4a,
    ribbon: 0xf4ead2,
    text: "Hay momentos que quisiera guardar para siempre: las risas, las miradas y esa calidez que aparece cuando estoy contigo. Tú haces que todo se sienta un poquito más luminoso.",
  },
  {
    title: "Otoño",
    color: 0x8c4a3c,
    ribbon: 0xd9a760,
    text: "Me gustan las historias que construimos, incluso las que parecen pequeñas. Cada recuerdo contigo tiene ese encanto de las cosas que uno quisiera volver a vivir.",
  },
  {
    title: "Invierno",
    color: 0x46698f,
    ribbon: 0xe6eef7,
    text: "En medio del frío, hay personas que se sienten como hogar. Ojalá nunca nos falten noches tranquilas, abrazos largos y motivos para sonreír.",
  },
  {
    title: "El amor",
    color: 0xf0e3c6,
    ribbon: 0x9b2f3f,
    special: true,
    text: "Los otros cuatro regalos representan estaciones. Este no representa ninguna, porque lo que quiero entregarte no depende del clima ni del calendario: es el cariño que siento por ti, y todas las cosas bonitas que todavía quisiera compartir contigo.",
  },
];

// Texto, colores y fecha de desbloqueo reemplazables. Para cambiar la música, reemplaza el archivo "musica.mp3" en la misma carpeta y pon la ruta en MUSIC_URL.
const LETTER =
  "Si pudiera guardar algo de este año, serían todos esos pequeños momentos que hicieron que mi mundo fuera un poquito más bonito.\n\nAunque hoy haya kilómetros entre nosotros, miramos la misma luna, y cada día que pasa es uno menos para abrazarte.\n\nGracias por formar parte de mi historia.\n\nY si hay algo que deseo para esta Navidad, es que todavía nos queden muchísimas historias por vivir.";
// Fecha y hora reemplazables
const CONTENT_UNLOCK_AT = "2026-12-24T00:00:00-06:00"; // fecha y hora para desbloquear la web. Formato: "AAAA-MM-DDTHH:mm:ss-06:00"
const MUSIC_URL = ""; // opcional: ruta a tu MP3 instrumental libre de derechos, p. ej. "musica.mp3"
const REUNION = ""; // fecha del reencuentro "AAAA-MM-DD" (vacío = no se muestra)
/* ------------------------------------------- */

const $ = (id) => document.getElementById(id);

function setupContentCountdown() {
  const button = $("start"),
    countdown = $("countdown"),
    label = $("countdownLabel");
  const target = CONTENT_UNLOCK_AT ? new Date(CONTENT_UNLOCK_AT).getTime() : 0;
  const valid = !CONTENT_UNLOCK_AT || Number.isFinite(target);
  if (!valid) {
    label.textContent = "Fecha de apertura no válida";
    button.disabled = true;
    button.textContent = "CONFIGURA LA FECHA";
    return;
  }
  if (!target) {
    countdown.style.display = "none";
    label.textContent = "Tu historia está lista";
    button.disabled = false;
    button.textContent = "COMENZAR LA HISTORIA →";
    return;
  }
  const fields = {
    days: $("days"),
    hours: $("hours"),
    minutes: $("minutes"),
    seconds: $("seconds"),
  };
  const update = () => {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      Object.values(fields).forEach((el) => (el.textContent = "00"));
      label.textContent = "Ha llegado el momento";
      button.disabled = false;
      button.textContent = "COMENZAR LA HISTORIA →";
      clearInterval(timer);
      return;
    }
    const total = Math.floor(remaining / 1000);
    fields.days.textContent = String(Math.floor(total / 86400)).padStart(
      2,
      "0",
    );
    fields.hours.textContent = String(
      Math.floor((total % 86400) / 3600),
    ).padStart(2, "0");
    fields.minutes.textContent = String(
      Math.floor((total % 3600) / 60),
    ).padStart(2, "0");
    fields.seconds.textContent = String(total % 60).padStart(2, "0");
    button.disabled = true;
    button.textContent = "DISPONIBLE PRONTO";
  };
  let timer = null;

  update();

  if (target > Date.now()) {
    timer = setInterval(update, 1000);
  }
}
const LOW =
  matchMedia("(pointer:coarse)").matches ||
  (navigator.hardwareConcurrency || 4) <= 4;
const CALM = matchMedia("(prefers-reduced-motion:reduce)").matches;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mats = new Map();
const mat = (c, o = {}) => {
  const k = c + JSON.stringify(o);
  if (!mats.has(k))
    mats.set(
      k,
      new THREE.MeshStandardMaterial({
        color: c,
        flatShading: false,
        roughness: 0.75,
        ...o,
      }),
    );
  return mats.get(k);
};
function mesh(geo, m, parent, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = !LOW;
  parent.add(o);
  return o;
}
function radial(inner) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d"),
    r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, inner);
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const GLOW = radial("rgba(255,255,255,1)"),
  SHADE = radial("rgba(3,10,22,.75)");
function rounded(w, h, d, r = 0.05) {
  const a = w / 2 - r,
    b = h / 2 - r,
    q = new THREE.Shape();
  q.moveTo(-a, -b);
  q.lineTo(a, -b);
  q.lineTo(a, b);
  q.lineTo(-a, b);
  const g = new THREE.ExtrudeGeometry(q, {
    depth: d - 2 * r,
    bevelSize: r,
    bevelThickness: r,
    bevelSegments: 4,
  });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return g;
}
/* pino de ramas en capas con borde irregular */
function pine() {
  const pts = [V(0, -1.5, 0)];
  for (let i = 0; i < 6; i++) {
    const y = -1.3 + i * 0.45,
      r = 1.05 - i * 0.15;
    pts.push(V(r, y, 0), V(r * 0.45, y + 0.38, 0));
  }
  pts.push(V(0, 1.6, 0));
  const g = new THREE.LatheGeometry(
      pts.map((v) => new THREE.Vector2(v.x, v.y)),
      18,
    ),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k =
      1 + Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 9 + p.getY(i) * 7) * 0.12;
    p.setX(i, p.getX(i) * k);
    p.setZ(i, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}
/* bloom simulado con sprites aditivos */
function halo(parent, color, size, opacity, x = 0, y = 0, z = 0) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: GLOW,
      color,
      opacity,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  s.scale.setScalar(size);
  s.position.set(x, y, z);
  parent.add(s);
  return s;
}

class SceneManager {
  constructor() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: !LOW,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LOW ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = !LOW;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.prepend(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x071321);
    this.scene.fog = new THREE.FogExp2(0x0b1b30, 0.017);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    addEventListener("resize", () => this.resize());
    this.resize();
  }
  resize() {
    this.renderer.setSize(innerWidth, innerHeight);
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }
}

class EnvironmentManager {
  constructor(scene) {
    scene.add(new THREE.HemisphereLight(0x8fb4e8, 0x14243c, 1.1));
    const moon = new THREE.DirectionalLight(0xbdd4ff, 1.3);
    moon.position.set(-10, 16, 6);
    moon.castShadow = !LOW;
    moon.shadow.mapSize.set(1024, 1024);
    Object.assign(moon.shadow.camera, {
      left: -12,
      right: 12,
      top: 12,
      bottom: -12,
    });
    moon.shadow.radius = 4;
    scene.add(moon);
    const ground = new THREE.PlaneGeometry(160, 160, 60, 60);
    ground.rotateX(-Math.PI / 2);
    const p = ground.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        d = Math.hypot(x, z);
      p.setY(
        i,
        d > 9
          ? (Math.sin(x * 0.3) * Math.cos(z * 0.25) + 1) *
              Math.min((d - 9) / 10, 1) *
              0.7
          : 0,
      );
    }
    ground.computeVertexNormals();
    mesh(ground, mat(0xc9d8ee), scene);
    const disc = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfdf8e8, fog: false }),
    );
    disc.position.set(-9, 18, -50);
    scene.add(disc);
    halo(scene, 0x9fbfff, 18, 0.55, -9, 18, -50).material.fog = false;
    const n = LOW ? 150 : 300,
      trees = new THREE.InstancedMesh(pine(), mat(0x164238), n),
      d = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        r = 15 + Math.random() * 30;
      let x = Math.cos(a) * r,
        z = Math.sin(a) * r;
      if (z > 0 && Math.abs(x) < 13) x += x < 0 ? -13 : 13;
      const s = 0.8 + Math.random() * 1.6;
      d.position.set(x, 1.4 * s, z);
      d.scale.set(s, s, s);
      d.updateMatrix();
      trees.setMatrixAt(i, d.matrix);
    }
    scene.add(trees);
    for (let i = 0; i < 14; i++) {
      const h = 9 + Math.random() * 11;
      mesh(
        new THREE.ConeGeometry(h * 1.1, h, 40, 6),
        mat(0x152c48),
        scene,
        -70 + i * 11,
        h / 2 - 1,
        -65 - Math.random() * 8,
      );
    }
  }
}

class SnowParticleSystem {
  constructor(scene, count) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++)
      pos.set(
        [
          (Math.random() - 0.5) * 50,
          Math.random() * 22,
          (Math.random() - 0.5) * 50,
        ],
        i * 3,
      );
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.u = { t: { value: 0 }, map: { value: GLOW } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: false,
      vertexShader:
        "uniform float t;void main(){vec3 p=position;p.y=mod(p.y-t*(.7+fract(p.x*7.)*.7),22.);p.x+=sin(t*.5+p.z)*.4;vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=min(90./-v.z,14.);gl_Position=projectionMatrix*v;}",
      fragmentShader:
        "uniform sampler2D map;void main(){gl_FragColor=vec4(.95,.96,.98,texture2D(map,gl_PointCoord).a*.9);}",
    });
    const pts = new THREE.Points(g, m);
    pts.frustumCulled = false;
    scene.add(pts);
  }
  update(t) {
    this.u.t.value = t;
  }
}

function branchTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const x = c.getContext("2d");
  x.lineCap = "round";
  const line = (a, b, d, e, col, w) => {
    x.strokeStyle = col;
    x.lineWidth = w;
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(d, e);
    x.stroke();
  };
  const twig = (sx, sy, ang, len) => {
    const dx = Math.cos(ang),
      dy = Math.sin(ang);
    line(sx, sy, sx + dx * len, sy + dy * len, "#4a3423", 4);
    for (let t = 0; t < len; t += 3.2)
      for (const side of [-1, 1]) {
        const px = sx + dx * t,
          py = sy + dy * t,
          a = ang + side * (0.65 + Math.random() * 0.45),
          l = 17 + Math.random() * 17;
        line(
          px,
          py,
          px + Math.cos(a) * l,
          py + Math.sin(a) * l,
          `hsl(${135 + Math.random() * 30},${32 + Math.random() * 18}%,${17 + Math.random() * 20}%)`,
          2.6,
        );
      }
    for (let i = 0; i < len / 22; i++) {
      const t = Math.random() * len;
      x.fillStyle = "rgba(232,240,250,.8)";
      x.beginPath();
      x.ellipse(
        sx + dx * t,
        sy + dy * t - 3,
        3 + Math.random() * 5,
        2.5,
        ang,
        0,
        7,
      );
      x.fill();
    }
  };
  for (let i = 0; i < 5; i++) {
    const px = 60 + i * 72,
      l = 150 - i * 20;
    twig(px, 160, -0.65, l);
    twig(px + 25, 160, 0.65, l);
  }
  twig(8, 160, 0, 470);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
/* dos láminas cruzadas, curvadas: cae al centro y la punta sube */
function branchGeo() {
  const pos = [],
    uv = [],
    idx = [],
    S = 6;
  for (const roll of [0, 1.05]) {
    const base = pos.length / 3;
    for (let i = 0; i <= S; i++) {
      const u = i / S,
        y = -0.16 * Math.sin(u * Math.PI) + 0.09 * u * u * u;
      for (const v of [0, 1]) {
        const w = (v - 0.5) * 0.66;
        pos.push(u, y + Math.sin(roll) * w, Math.cos(roll) * w);
        uv.push(u, v);
      }
    }
    for (let i = 0; i < S; i++) {
      const q = base + i * 2;
      idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

class ChristmasTree {
  constructor(scene) {
    const g = new THREE.Group();
    g.position.z = -1;
    scene.add(g);
    this.boost = 0;
    this.target = 0;
    mesh(
      new THREE.CylinderGeometry(0.35, 0.45, 1.2, 24),
      mat(0x4a2f22),
      g,
      0,
      0.6,
    );
    for (let i = 0; i < 6; i++) {
      const c = mesh(
        new THREE.ConeGeometry(1.25 - i * 0.18, 1.6, 24, 1, true),
        mat(0x0c2419),
        g,
        0,
        1.9 + i * 0.76,
      );
      c.rotation.y = i * 0.4;
    }
    /* ramas con agujas finas y algo de nieve */
    const N = LOW ? 520 : 760,
      branches = new THREE.InstancedMesh(
        branchGeo(),
        new THREE.MeshStandardMaterial({
          map: branchTexture(),
          alphaTest: 0.35,
          side: THREE.DoubleSide,
          roughness: 0.9,
          emissive: 0x07150e,
        }),
        N,
      ),
      o = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const k = i / N,
        h = 1 - Math.pow(1 - k, 0.66),
        a = i * 2.39996 + Math.random() * 0.3,
        len = (2.55 * (1 - h) + 0.45) * (0.85 + Math.random() * 0.28);
      o.position.set(0, 1.25 + h * 5.15 + (Math.random() - 0.5) * 0.22, 0);
      o.rotation.set(
        (Math.random() - 0.5) * 0.3,
        a,
        -0.24 + h * 0.55 + (Math.random() - 0.5) * 0.2,
        "YZX",
      );
      o.scale.setScalar(len);
      o.updateMatrix();
      branches.setMatrixAt(i, o.matrix);
      branches.setColorAt(
        i,
        new THREE.Color().setScalar(0.72 + Math.random() * 0.45),
      );
    }
    branches.castShadow = false;
    g.add(branches);
    /* guirnalda en espiral */
    const garland = [];
    for (let i = 0; i < 150; i++) {
      const k = i / 150,
        a = k * Math.PI * 11,
        y = 1.2 + k * 5.2,
        r = 2.65 * (1 - k) + 0.22;
      garland.push(V(Math.cos(a) * r, y + Math.sin(i) * 0.06, Math.sin(a) * r));
    }
    g.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(garland),
        new THREE.LineBasicMaterial({ color: 0x8a7040 }),
      ),
    );
    this.lights = new THREE.Points(
      new THREE.BufferGeometry().setFromPoints(
        garland.filter((_, i) => i % 2 == 0),
      ),
      new THREE.PointsMaterial({
        map: GLOW,
        color: 0xffcf7a,
        size: 0.4,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    g.add(this.lights);
    const ball = new THREE.SphereGeometry(0.14, 24, 18);
    for (let i = 0; i < 24; i++) {
      const k = (i + 0.5) / 26,
        a = i * 2.4,
        r = 2.6 * (1 - k) + 0.15;
      mesh(
        ball,
        mat([0xe8c98b, 0x8c3b45, 0xd8e2ee][i % 3], {
          metalness: 0.6,
          roughness: 0.3,
        }),
        g,
        Math.cos(a) * r,
        1.3 + k * 5,
        Math.sin(a) * r,
      );
    }
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + Math.PI / 2,
        r = i % 2 ? 0.2 : 0.48;
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    this.star = mesh(
      new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }),
      mat(0xffe2a6, { emissive: 0xffc760, emissiveIntensity: 1.6 }),
      g,
      0,
      6.95,
    );
    this.starGlow = halo(g, 0xffcf7a, 2.8, 0.7, 0, 6.95, 0.1);
    this.aura = halo(g, 0xffb95e, 9, 0.14, 0, 3.4, 0.5);
    this.lamp = new THREE.PointLight(0xffb860, 30, 18, 1.6);
    this.lamp.position.set(0, 3, 2.6);
    g.add(this.lamp);
  }
  update(t, dt) {
    this.boost += (this.target - this.boost) * dt * 0.6;
    const b = this.boost;
    this.lights.material.size = 0.4 + Math.sin(t * 2) * 0.03 + b * 0.22;
    this.lamp.intensity = 30 + b * 40;
    this.aura.material.opacity = 0.14 + b * 0.18;
    this.starGlow.scale.setScalar(2.8 + b * 2 + Math.sin(t * 1.5) * 0.15);
  }
}

class DistanceThread {
  constructor(scene) {
    const a = V(-7, 9, -20),
      b = V(7, 11, -20);
    this.curve = new THREE.QuadraticBezierCurve3(a, V(0, 18, -20), b);
    this.k = 0;
    this.target = 0;
    this.line = new THREE.Mesh(
      new THREE.TubeGeometry(this.curve, 200, 0.05, 8),
      new THREE.MeshBasicMaterial({ color: 0xffd58a, fog: false }),
    );
    scene.add(this.line);
    for (const p of [a, b]) {
      halo(scene, 0xffd58a, 2.6, 0.8, p.x, p.y, p.z);
      halo(scene, 0xffffff, 0.6, 1, p.x, p.y, p.z);
    }
    this.spark = halo(scene, 0xfff1d0, 1.4, 1);
    const n = 600,
      st = new Float32Array(n * 3);
    for (let i = 0; i < n; i++)
      st.set([(Math.random() - 0.5) * 180, 8 + Math.random() * 60, -75], i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(st, 3));
    scene.add(
      new THREE.Points(
        g,
        new THREE.PointsMaterial({
          color: 0xdfe9ff,
          size: 1.6,
          sizeAttenuation: false,
          fog: false,
        }),
      ),
    );
  }
  update(t, dt) {
    this.k += (this.target - this.k) * Math.min(dt, 1);
    const g = this.line.geometry;
    g.setDrawRange(0, Math.floor((g.index.count / 48) * this.k) * 48);
    this.spark.visible = this.k > 0.02;
    this.spark.position.copy(this.curve.getPoint(((t * 0.18) % 1) * this.k));
  }
}

class GiftManager {
  constructor(scene) {
    const spots = [
      [-3.9, 2.3],
      [-2.1, 3.4],
      [2.1, 3.4],
      [3.9, 2.3],
      [0, 4.3],
    ];
    this.items = GIFTS.map((data, i) => this.build(scene, data, i, spots[i]));
  }
  build(scene, data, i, [x, z]) {
    const sp = data.special,
      w = sp ? 1.25 : 0.95,
      h = sp ? 1 : 0.78 + (i % 2) * 0.14;
    const root = new THREE.Group(),
      body = new THREE.Group();
    root.add(body);
    scene.add(root);
    root.scale.setScalar(0.001);
    const m = mat(data.color, { roughness: 0.45, metalness: 0.15 }),
      r = mat(data.ribbon, { roughness: 0.3, metalness: 0.35 });
    mesh(rounded(w, h, w), m, body, 0, h / 2);
    mesh(new THREE.BoxGeometry(0.16, h + 0.01, w + 0.02), r, body, 0, h / 2);
    mesh(new THREE.BoxGeometry(w + 0.02, h + 0.01, 0.16), r, body, 0, h / 2);
    const lid = new THREE.Group();
    lid.position.set(0, h, -w / 2 - 0.05);
    body.add(lid);
    mesh(rounded(w + 0.12, 0.2, w + 0.12), m, lid, 0, 0.1, w / 2 + 0.05);
    mesh(
      new THREE.BoxGeometry(0.18, 0.22, w + 0.14),
      r,
      lid,
      0,
      0.1,
      w / 2 + 0.05,
    );
    mesh(
      new THREE.BoxGeometry(w + 0.14, 0.22, 0.18),
      r,
      lid,
      0,
      0.1,
      w / 2 + 0.05,
    );
    /* Moño clásico de regalo: dos lazos anchos de cinta, con pliegues,
     un nudo central y dos colas que descansan sobre la tapa. */
    const bow = new THREE.Group();
    lid.add(bow);
    const bowZ = w / 2 + 0.105;

    function makeLoop(side) {
      const sh = new THREE.Shape();
      if (side < 0) {
        sh.moveTo(-0.045, 0.285);
        sh.bezierCurveTo(-0.17, 0.39, -0.39, 0.57, -0.49, 0.43);
        sh.bezierCurveTo(-0.62, 0.25, -0.43, 0.075, -0.25, 0.105);
        sh.bezierCurveTo(-0.16, 0.12, -0.095, 0.205, -0.045, 0.285);
        const hole = new THREE.Path();
        hole.moveTo(-0.13, 0.285);
        hole.bezierCurveTo(-0.23, 0.34, -0.38, 0.455, -0.405, 0.405);
        hole.bezierCurveTo(-0.45, 0.31, -0.34, 0.19, -0.245, 0.19);
        hole.bezierCurveTo(-0.19, 0.19, -0.155, 0.24, -0.13, 0.285);
        sh.holes.push(hole);
      } else {
        sh.moveTo(0.045, 0.285);
        sh.bezierCurveTo(0.17, 0.39, 0.39, 0.57, 0.49, 0.43);
        sh.bezierCurveTo(0.62, 0.25, 0.43, 0.075, 0.25, 0.105);
        sh.bezierCurveTo(0.16, 0.12, 0.095, 0.205, 0.045, 0.285);
        const hole = new THREE.Path();
        hole.moveTo(0.13, 0.285);
        hole.bezierCurveTo(0.23, 0.34, 0.38, 0.455, 0.405, 0.405);
        hole.bezierCurveTo(0.45, 0.31, 0.34, 0.19, 0.245, 0.19);
        hole.bezierCurveTo(0.19, 0.19, 0.155, 0.24, 0.13, 0.285);
        sh.holes.push(hole);
      }
      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.055,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.018,
        bevelThickness: 0.014,
        curveSegments: 18,
      });
      const loop = mesh(geo, r, bow, 0, 0, bowZ);
      loop.castShadow = !LOW;
      loop.receiveShadow = true;
    }
    makeLoop(-1);
    makeLoop(1);

    // Costuras/pliegues sutiles para dar lectura de cinta doblada.
    function fold(points) {
      const curve = new THREE.CatmullRomCurve3(
        points.map((p) => V(p[0], p[1], p[2])),
      );
      const line = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.009, 6, false),
        new THREE.MeshStandardMaterial({ color: data.color, roughness: 0.72 }),
      );
      bow.add(line);
    }
    fold([
      [-0.045, 0.29, bowZ + 0.064],
      [-0.16, 0.31, bowZ + 0.064],
      [-0.29, 0.34, bowZ + 0.064],
      [-0.39, 0.42, bowZ + 0.064],
    ]);
    fold([
      [0.045, 0.29, bowZ + 0.064],
      [0.16, 0.31, bowZ + 0.064],
      [0.29, 0.34, bowZ + 0.064],
      [0.39, 0.42, bowZ + 0.064],
    ]);

    // Nudo central, ovalado y acolchado.
    const knot = mesh(
      new THREE.SphereGeometry(0.105, 24, 18),
      r,
      bow,
      0,
      0.292,
      bowZ + 0.045,
    );
    knot.scale.set(1.12, 0.76, 0.62);
    knot.castShadow = !LOW;

    // Dos colas anchas que salen del nudo y caen sobre la tapa.
    function makeTail(side) {
      const sh = new THREE.Shape();
      sh.moveTo(side * 0.045, 0.265);
      sh.bezierCurveTo(
        side * 0.12,
        0.22,
        side * 0.19,
        0.13,
        side * 0.25,
        0.045,
      );
      sh.lineTo(side * 0.39, -0.015);
      sh.lineTo(side * 0.34, 0.075);
      sh.bezierCurveTo(
        side * 0.25,
        0.17,
        side * 0.16,
        0.235,
        side * 0.045,
        0.305,
      );
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.035,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.012,
        bevelThickness: 0.009,
        curveSegments: 14,
      });
      const tail = mesh(geo, r, bow, 0, 0, bowZ - 0.025);
      tail.castShadow = !LOW;
      tail.receiveShadow = true;
    }
    makeTail(-1);
    makeTail(1);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 2, w * 2),
      new THREE.MeshBasicMaterial({
        map: SHADE,
        transparent: true,
        depthWrite: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.02;
    root.add(shadow);
    const inner = halo(body, sp ? 0xff9a8a : 0xffd58a, 0.1, 0, 0, h + 0.35, 0);
    const own = halo(
      root,
      sp ? 0xffb4a0 : data.color,
      sp ? 3.4 : 2,
      sp ? 0.4 : 0.22,
      0,
      0.7,
      -0.2,
    );
    let extra = null;
    if (sp) {
      const s = new THREE.Shape();
      s.moveTo(0, -0.35);
      s.bezierCurveTo(-0.6, 0.05, -0.35, 0.55, 0, 0.25);
      s.bezierCurveTo(0.35, 0.55, 0.6, 0.05, 0, -0.35);
      extra = mesh(
        new THREE.ExtrudeGeometry(s, {
          depth: 0.12,
          bevelSize: 0.04,
          bevelThickness: 0.04,
        }),
        mat(0xc8475a, { emissive: 0x7a1426 }),
        body,
        0,
        h,
        0,
      );
      extra.scale.setScalar(0.001);
      const ring = mesh(
        new THREE.TorusGeometry(1.1, 0.025, 12, 96),
        mat(0xe8c98b, { emissive: 0x8a6a30 }),
        root,
        0,
        0.06,
      );
      ring.rotation.x = Math.PI / 2;
    }
    root.position.set(x, 0, z);
    root.traverse((o) => (o.userData.gift = i));
    return {
      data,
      root,
      body,
      lid,
      inner,
      own,
      extra,
      h,
      x,
      z,
      open: false,
      seen: false,
      shown: false,
      o: 0,
      s: 0.001,
    };
  }
  layout(aspect) {
    const k = aspect < 0.8 ? 0.62 : 1;
    this.items.forEach((g) => (g.root.position.x = g.x * k));
  }
  update(t, dt) {
    this.items.forEach((g, i) => {
      g.s += ((g.shown ? 1 : 0.001) - g.s) * Math.min(dt * 3, 1);
      g.root.scale.setScalar(g.s);
      g.o += ((g.open ? 1 : 0) - g.o) * Math.min(dt * 3, 1);
      g.lid.rotation.x = -g.o * 1.9;
      g.body.position.y = 0.1 + Math.sin(t * 1.3 + i * 1.7) * 0.06 + g.o * 0.12;
      g.body.rotation.y =
        Math.sin(t * 0.5 + i) * 0.08 +
        (g.open ? 0 : g.hover ? Math.sin(t * 9) * 0.05 : 0);
      g.inner.material.opacity = g.o * 0.9;
      g.inner.scale.setScalar(0.1 + g.o * (g.data.special ? 3.2 : 2));
      if (g.extra) {
        g.extra.scale.setScalar(0.001 + g.o);
        g.extra.position.y = g.h + g.o * 0.9;
        g.extra.rotation.y = t * 0.8;
        g.own.material.opacity = 0.35 + Math.sin(t * 2) * 0.1;
      }
    });
  }
}

class CameraController {
  constructor(camera) {
    this.cam = camera;
    this.pos = V(0, 10, 34);
    this.look = V(0, 5, 0);
    this.goalP = this.pos.clone();
    this.goalL = this.look.clone();
    this.speed = 1;
    this.yaw = 0;
    this.tilt = 0;
    this.zoom = 1;
  }
  orbit(dx, dy) {
    const c = THREE.MathUtils.clamp;
    this.yaw = c(this.yaw - dx * 0.005, -1.1, 1.1);
    this.tilt = c(this.tilt + dy * 0.02, -2, 6);
  }
  pinch(f) {
    this.zoom = THREE.MathUtils.clamp(this.zoom * f, 0.7, 1.35);
  }
  reset() {
    this.yaw = 0;
    this.tilt = 0;
    this.zoom = 1;
  }
  to(p, l, speed = 1.6) {
    this.goalP.copy(p);
    this.goalL.copy(l);
    this.speed = speed;
  }
  wide() {
    const a = this.cam.aspect,
      half = a < 0.8 ? 3.2 : 5.2,
      d = Math.max(13, half / (Math.tan(Math.PI / 8) * a) + 3.5);
    this.to(V(0, 4.4, d), V(0, 2.7, 0), 1.2);
  }
  focus(p) {
    this.reset();
    const narrow = innerWidth <= 760 && innerHeight > innerWidth,
      side = narrow ? 0 : 1.5;
    this.to(
      V(p.x * 0.9 + side, 3.2, p.z + (narrow ? 8 : 5.5)),
      V(p.x + side, narrow ? -0.5 : 0.9, p.z),
      2,
    );
  }
  update(t, dt) {
    const k = 1 - Math.exp(-dt * this.speed);
    this.pos.lerp(this.goalP, k);
    this.look.lerp(this.goalL, k);
    const s = CALM ? 0 : 1;
    const o = this.pos
      .clone()
      .sub(this.look)
      .multiplyScalar(this.zoom)
      .applyAxisAngle(V(0, 1, 0), this.yaw)
      .add(this.look);
    this.cam.position.set(
      o.x + Math.sin(t * 0.23) * 0.18 * s,
      Math.max(1.2, o.y + this.tilt + Math.sin(t * 0.31) * 0.09 * s),
      o.z,
    );
    this.cam.lookAt(this.look);
  }
}

class CinematicSequence {
  constructor(cam) {
    this.cam = cam;
    this.t = -1;
    this.queue = [];
  }
  /* travelling de entrada: cada paso es [segundo, acción] */
  play(steps) {
    this.t = 0;
    this.queue = steps;
  }
  update(dt) {
    if (this.t < 0) return;
    this.t += dt;
    while (this.queue.length && this.t >= this.queue[0][0])
      this.queue.shift()[1]();
  }
}

class AudioManager {
  constructor() {
    this.on = false;
  }
  start() {
    if (MUSIC_URL) {
      this.el = new Audio(MUSIC_URL);
      this.el.loop = true;
      this.el.volume = 0.3;
    } else {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      this.ctx = new C();
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0.25;
      this.gain.connect(this.ctx.destination);
      /* melodía original tipo caja de música */
      const notes = [
          72, 76, 79, 83, 81, 79, 76, 0, 74, 77, 81, 84, 83, 79, 74, 0,
        ],
        bass = [48, 53];
      let i = 0;
      this.timer = setInterval(() => {
        if (this.ctx.state !== "running") return;
        if (notes[i % 16]) this.tone(notes[i % 16], 0.22, 2.2);
        if (i % 8 == 0) this.tone(bass[(i / 8) % 2], 0.3, 4.5);
        i++;
      }, 560);
    }
    this.toggle();
  }
  tone(n, v, len) {
    const c = this.ctx,
      o = c.createOscillator(),
      g = c.createGain(),
      t = c.currentTime;
    o.frequency.value = 440 * 2 ** ((n - 69) / 12);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(this.gain);
    o.start(t);
    o.stop(t + len);
  }
  toggle() {
    this.on = !this.on;
    if (this.el) this.on ? this.el.play().catch(() => {}) : this.el.pause();
    if (this.ctx) this.on ? this.ctx.resume() : this.ctx.suspend();
    return this.on;
  }
}

class UIManager {
  constructor() {
    const days = Math.ceil(
      (new Date(REUNION + "T00:00:00") - Date.now()) / 864e5,
    );
    $("letter").textContent =
      LETTER +
      (days > 0
        ? `\n\nFaltan ${days} ${days === 1 ? "día" : "días"} para volver a vernos.`
        : "");
  }
  show(id, v = true) {
    $(id).classList.toggle("on", v);
    $(id).inert = !v;
  }
  card(d) {
    $("cTitle").textContent = d.title;
    $("cText").textContent = d.text;
    this.show("card");
  }
  hint(text) {
    $("hint").textContent = text;
    $("hint").style.opacity = text ? 1 : 0;
  }
}

class GiftInteraction {
  constructor(sm, gifts, onPick) {
    const ray = new THREE.Raycaster(),
      p = new THREE.Vector2(),
      el = sm.renderer.domElement;
    let down = null;
    const hit = (e) => {
      p.set(
        (e.clientX / innerWidth) * 2 - 1,
        1 - (e.clientY / innerHeight) * 2,
      );
      ray.setFromCamera(p, sm.camera);
      const h = ray
        .intersectObjects(
          gifts.items.map((g) => g.root),
          true,
        )
        .find((h) => h.object.isMesh);
      return h ? h.object.userData.gift : -1;
    };
    el.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
    el.addEventListener("pointerup", (e) => {
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 14) {
        const i = hit(e);
        if (i >= 0) onPick(i);
      }
      down = null;
    });
    el.addEventListener("pointermove", (e) => {
      const i = hit(e);
      gifts.items.forEach((g, n) => (g.hover = n === i));
      el.style.cursor = i >= 0 ? "pointer" : "default";
    });
    addEventListener("keydown", (e) => {
      if (e.key >= "1" && e.key <= "5") onPick(e.key - 1);
    });
  }
}

function main() {
  setupContentCountdown();
  const sm = new SceneManager(),
    scene = sm.scene;
  new EnvironmentManager(scene);
  const snow = new SnowParticleSystem(scene, LOW ? 900 : 2200),
    tree = new ChristmasTree(scene),
    thread = new DistanceThread(scene),
    gifts = new GiftManager(scene);
  const cam = new CameraController(sm.camera),
    seq = new CinematicSequence(cam),
    audio = new AudioManager(),
    ui = new UIManager();
  let state = "intro",
    active = null;
  gifts.layout(sm.camera.aspect);
  ["card", "final"].forEach((id) => ui.show(id, false));
  const forest = () => {
    state = "forest";
    cam.wide();
    const n = gifts.items.filter((g) => g.seen).length;
    thread.target = n / 5;
    ui.hint(
      n < 5 ? `Toca un regalo (${n} de 5). Desliza para mirar alrededor` : "",
    );
    $("reread").style.display = n < 5 ? "none" : "block";
  };
  const finale = () => {
    state = "final";
    ui.hint("");
    cam.wide();
    tree.target = 1;
    thread.target = 1;
    gifts.items.forEach((g) => (g.open = true));
    $("reread").style.display = "none";
    setTimeout(() => {
      if (state === "final") ui.show("final");
    }, 2600);
  };
  $("start").onclick = () => {
    ui.show("intro", false);
    audio.start();
    $("sound").style.display = "block";
    state = "travel";
    cam.wide();
    cam.speed = 0.45;
    seq.play(
      gifts.items
        .map((g, i) => [3 + i * 0.6, () => (g.shown = true)])
        .concat([[6.4, forest]]),
    );
  };
  const el = sm.renderer.domElement,
    ptr = new Map();
  const free = () => state === "forest" || state === "final";
  el.addEventListener("pointerdown", (e) => {
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", (e) => {
    const prev = ptr.get(e.pointerId);
    if (!prev || !free()) return;
    const now = [e.clientX, e.clientY];
    if (ptr.size === 2) {
      const other = [...ptr].find(([id]) => id !== e.pointerId)[1],
        d = (q) => Math.hypot(q[0] - other[0], q[1] - other[1]);
      cam.pinch(d(prev) / Math.max(d(now), 1));
    } else {
      cam.orbit(now[0] - prev[0], now[1] - prev[1]);
      cam.speed = 3;
    }
    ptr.set(e.pointerId, now);
  });
  for (const n of ["pointerup", "pointercancel"])
    el.addEventListener(n, (e) => ptr.delete(e.pointerId));
  el.addEventListener(
    "wheel",
    (e) => {
      if (free()) cam.pinch(1 + e.deltaY * 0.001);
    },
    { passive: true },
  );
  new GiftInteraction(sm, gifts, (i) => {
    if (state !== "forest") return;
    state = "gift";
    active = gifts.items[i];
    ui.hint("");
    $("reread").style.display = "none";
    active.open = true;
    cam.focus(active.root.position);
    setTimeout(() => ui.card(active.data), 1100);
  });
  $("close").onclick = () => {
    ui.show("card", false);
    const first = !active.seen;
    active.seen = true;
    active.open = false;
    if (first && gifts.items.every((g) => g.seen)) finale();
    else forest();
  };
  $("closeFinal").onclick = () => {
    ui.show("final", false);
    forest();
  };
  $("reread").onclick = finale;
  $("sound").onclick = () =>
    ($("sound").textContent = audio.toggle() ? "Silenciar" : "Activar sonido");
  addEventListener("resize", () => {
    gifts.layout(sm.camera.aspect);
    if (state === "gift") cam.focus(active.root.position);
    else if (state !== "intro") cam.wide();
  });
  const clock = new THREE.Clock();
  let t = 0;
  sm.renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    seq.update(dt);
    cam.update(t, dt);
    snow.update(t);
    tree.update(t, dt);
    thread.update(t, dt);
    gifts.update(t, dt);
    sm.renderer.render(scene, sm.camera);
  });
}
try {
  if (!window.THREE) throw 0;
  main();
} catch (e) {
  console.error(e);
  $("start").disabled = true;
  $("start").textContent = "No se pudo iniciar el 3D: " + (e.message || e);
}
