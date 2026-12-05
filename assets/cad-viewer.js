/* Interactive STL viewer for the Drawings page (three.js r160, vendored in assets/vendor/three). */
import * as THREE from "./vendor/three/three.module.min.js";
import { STLLoader } from "./vendor/three/STLLoader.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";

const root = document.getElementById("cad");
if (root) init(root);

function init(root) {
  const stage = root.querySelector(".cad-stage");
  const status = root.querySelector(".cad-status");
  const dims = root.querySelector(".cad-dims");
  const dl = root.querySelector(".cad-download");
  const tabs = Array.from(root.querySelectorAll(".cad-tab"));
  const spinBtn = root.querySelector(".cad-spin");
  const resetBtn = root.querySelector(".cad-reset");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    status.textContent = "3D view needs WebGL, which this browser doesn't provide. Use the download link or the drawings below.";
    root.classList.add("no-webgl");
    return;
  }
  root.classList.add("ready");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("role", "img");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 1, 20000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(1, 1.6, 1.2);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.5);
  fill.position.set(-1.2, 0.4, -0.8);
  scene.add(fill);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  const SPIN_MS = 6000, SPIN_FRAME_MS = 33, UP = new THREE.Vector3(0, 1, 0);
  let spin = null;                            // { start, done } while a one-turn rotation runs

  const loader = new STLLoader();
  const cache = {};
  let mesh = null, home = null, frame = null;

  // Render only on demand, and never while the viewer is off-screen or the tab is hidden,
  // so a spinning model can't slow down the rest of the page.
  let onScreen = true, lastSpinFrame = 0;
  function render() { renderer.render(scene, camera); }
  // One full turn around the model, eased in and out; the camera orbits the target.
  function spinStep(now) {
    const t = Math.min(1, (now - spin.start) / SPIN_MS);
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const offset = camera.position.clone().sub(controls.target).applyAxisAngle(UP, (e - spin.done) * 2 * Math.PI);
    spin.done = e;
    camera.position.copy(controls.target).add(offset);
    camera.lookAt(controls.target);
    if (t >= 1) endSpin();
  }
  function loop(now) {
    frame = null;
    if (!onScreen || document.hidden) return;
    if (spin) {
      // spinning: 30 fps is plenty and leaves the rest of the page responsive
      if (now - lastSpinFrame < SPIN_FRAME_MS) { frame = requestAnimationFrame(loop); return; }
      lastSpinFrame = now;
      spinStep(now);
    }
    const moving = controls.update();
    render();
    if (moving || spin) frame = requestAnimationFrame(loop);
  }
  function kick() { if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(loop); }
  new IntersectionObserver(es => { onScreen = es[0].isIntersecting; kick(); }).observe(stage);
  document.addEventListener("visibilitychange", kick);
  controls.addEventListener("change", kick);

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    kick();
  }
  new ResizeObserver(resize).observe(stage);

  function frameModel(geom) {
    geom.computeBoundingSphere();
    const r = geom.boundingSphere.radius;
    const dist = r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.05;
    const dir = new THREE.Vector3(0.55, 0.45, 1.3).normalize();
    camera.position.copy(dir.multiplyScalar(dist));
    camera.near = dist / 100; camera.far = dist * 10;
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.minDistance = r * 0.4;
    controls.maxDistance = r * 8;
    controls.update();
    home = { pos: camera.position.clone() };
  }

  function show(tab) {
    tabs.forEach(t => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
    const src = tab.dataset.src;
    dl.href = src;
    dl.textContent = "Download " + tab.textContent.trim() + " (STL)";
    renderer.domElement.setAttribute("aria-label", "3D model of the " + tab.dataset.label + ". Drag to rotate.");
    status.textContent = "Loading " + tab.textContent.trim() + "…";
    status.hidden = false;
    const use = geom => {
      if (mesh) scene.remove(mesh);
      mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
        color: new THREE.Color(tab.dataset.color), roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide }));
      scene.add(mesh);
      const s = geom.userData.size;
      dims.textContent = `${s.x.toFixed(0)} × ${s.y.toFixed(0)} × ${s.z.toFixed(0)} mm` +
        ` (${(s.x / 25.4).toFixed(1)} × ${(s.y / 25.4).toFixed(1)} × ${(s.z / 25.4).toFixed(1)} in), width × height × depth`;
      frameModel(geom);
      status.hidden = true;
      kick();
    };
    if (cache[src]) { use(cache[src]); return; }
    loader.load(src, geom => {
      geom.rotateX(-Math.PI / 2);              // CAD files are Z-up; three.js is Y-up
      geom.computeBoundingBox();
      const size = new THREE.Vector3(); geom.boundingBox.getSize(size);
      const c = new THREE.Vector3(); geom.boundingBox.getCenter(c);
      geom.translate(-c.x, -c.y, -c.z);
      geom.userData.size = size;
      cache[src] = geom;
      if (tab.getAttribute("aria-selected") === "true") use(geom);
    }, undefined, () => { status.textContent = "Couldn't load the model. Use the download link instead."; });
  }

  tabs.forEach(t => t.addEventListener("click", () => show(t)));
  root.querySelector(".cad-tabs").addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0 || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); show(n);
  });
  resetBtn.addEventListener("click", () => {
    if (!home) return;
    camera.position.copy(home.pos); controls.target.set(0, 0, 0); controls.update(); kick();
  });
  // Each click turns the model once (360°), then rendering stops again.
  function startSpin() {
    if (spin || !mesh) return;
    spin = { start: performance.now(), done: 0 };
    lastSpinFrame = 0;
    renderer.setPixelRatio(1);                 // lighter frames while it turns
    resize();
    spinBtn.disabled = true;
    spinBtn.textContent = "↻ Rotating…";
    kick();
  }
  function endSpin() {
    if (!spin) return;
    spin = null;
    renderer.setPixelRatio(DPR);
    resize();
    spinBtn.disabled = false;
    spinBtn.textContent = "↻ Rotate 360°";
    kick();                                    // one sharp frame at full resolution
  }
  spinBtn.addEventListener("click", startSpin);
  spinBtn.removeAttribute("aria-pressed");
  spinBtn.textContent = "↻ Rotate 360°";
  // dragging the model cancels a turn in progress
  renderer.domElement.addEventListener("pointerdown", endSpin);
  resize();
  show(tabs[0]);
}
