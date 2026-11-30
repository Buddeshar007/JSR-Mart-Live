/* =====================================================
   JSR MART – three-scene.js
   Hero banner me floating 3D shopping objects
   (bag, gift, coin, ball, rings). Mouse se parallax.
   Colors / objects badalne ho to neeche edit karo.
   ===================================================== */
(function () {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas || typeof THREE === "undefined") return;                       // CDN load nahi hua to chup-chaap skip
  if (matchMedia("(max-width: 900px)").matches) return;                      // mobile par bhaari 3D nahi
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const hero = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 14;
  const VIS_H = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;   // z=0 par visible height
  let visW = VIS_H * 3;

  /* ---------- Lights ---------- */
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(5, 8, 10);
  scene.add(key);
  const pinkLight = new THREE.PointLight(0xff2d6f, 1.3, 40);
  pinkLight.position.set(-8, -4, 6);
  scene.add(pinkLight);
  const violetLight = new THREE.PointLight(0x7c3aed, 1.3, 40);
  violetLight.position.set(8, 4, 6);
  scene.add(violetLight);

  /* ---------- Helpers ---------- */
  const mat = (color, extra) =>
    new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.35, metalness: 0.25 }, extra || {}));

  const items = [];
  // fx, fy = hero ke andar position (0 se 1), size = scale, speed = ghoomne ki speed, depth = parallax
  function place(obj, fx, fy, size, speed, depth) {
    obj.userData = { fx, fy, speed, depth, phase: Math.random() * Math.PI * 2 };
    obj.scale.setScalar(size);
    scene.add(obj);
    items.push(obj);
  }

  /* ---------- Objects ---------- */
  function makeBag() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2, 2.4, 0.9), mat(0xffffff));
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.5, 0.92), mat(0xff2d6f));
    stripe.position.y = -0.2;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 10, 28, Math.PI), mat(0xffd1e3));
    handle.position.y = 1.2;
    g.add(body, stripe, handle);
    return g;
  }

  function makeGift() {
    const g = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), mat(0x7c3aed));
    const ribV = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.74, 1.74), mat(0xfacc15));
    const ribH = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.3, 1.74), mat(0xfacc15));
    ribH.position.y = 0.45;
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 10, 24), mat(0xfacc15));
    bow.position.y = 1.0;
    bow.rotation.y = Math.PI / 2;
    g.add(box, ribV, ribH, bow);
    return g;
  }

  function makeCoin() {
    const coin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 0.9, 0.18, 40),
      mat(0xfbbf24, { metalness: 0.85, roughness: 0.25 })
    );
    coin.rotation.x = Math.PI / 2;
    const wrap = new THREE.Group();
    wrap.add(coin);
    return wrap;
  }

  const ball = () => new THREE.Mesh(new THREE.SphereGeometry(0.5, 28, 28), mat(0x22d3ee));
  const ring = (c) => new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.12, 14, 40), mat(c));
  const crystal = () =>
    new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), mat(0xffffff, { transparent: true, opacity: 0.85 }));

  place(makeBag(),   0.66, 0.50, 1.00, 0.45, 1.0);
  place(makeGift(),  0.84, 0.72, 0.85, 0.35, 0.8);
  place(makeCoin(),  0.76, 0.22, 0.90, 1.10, 1.2);
  place(makeCoin(),  0.93, 0.34, 0.55, 1.40, 0.6);
  place(ball(),      0.58, 0.82, 0.85, 0.50, 0.7);
  place(ball(),      0.97, 0.80, 0.50, 0.60, 0.5);
  place(ring(0xff2d6f), 0.70, 0.88, 1.00, 0.80, 0.9);
  place(ring(0xfacc15), 0.90, 0.12, 0.70, 0.90, 0.6);
  place(crystal(),   0.62, 0.18, 0.80, 0.70, 1.1);
  place(crystal(),   0.88, 0.52, 0.55, 0.55, 0.9);

  /* ---------- Resize ---------- */
  function resize() {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    visW = VIS_H * camera.aspect;
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("load", resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(hero);

  /* ---------- Mouse parallax ---------- */
  let mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
  });

  /* ---------- Animate (hero screen se bahar ho to rukta hai) ---------- */
  let visible = true;
  if (window.IntersectionObserver) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(hero);
  }
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!visible || document.hidden) return;

    const t = clock.getElapsedTime();
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;

    items.forEach((m) => {
      const d = m.userData;
      m.position.x = (d.fx - 0.5) * visW + mx * 1.6 * d.depth;
      m.position.y = (0.5 - d.fy) * VIS_H - my * 1.0 * d.depth + Math.sin(t * 0.9 + d.phase) * 0.35;
      m.rotation.y = t * d.speed + mx * 1.2;
      m.rotation.x = Math.sin(t * d.speed * 0.8 + d.phase) * 0.4 + my * 0.6;
    });

    renderer.render(scene, camera);
  }
  animate();
})();
