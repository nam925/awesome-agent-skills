# Pinned APIs (offline replacement for Context7)

Versions are locked by `template/package-lock.json` and installed from `vendor/npm-cache`. The patterns below are the ones the template uses and its tests cover; stay on them unless you also update the lock file.

| Package | Version |
|---|---|
| three / @types/three | 0.187.0 |
| gsap (ScrollTrigger included) | 3.15.1 |
| lenis | 1.3.29 |
| vite | 8.4.0 |
| typescript | 7.0.2 |
| @playwright/test | 1.65.1 (browsers: run `npx playwright install` once, online; this PC already has them in `%LOCALAPPDATA%\ms-playwright`) |
| vitest | 5.1.2 |
| sharp | 0.35.5 (poster encoding) |

## Three.js 0.187

- Addons: `three/addons/geometries/RoundedBoxGeometry.js`, `three/addons/utils/BufferGeometryUtils.js` (`mergeGeometries(geos, false)`; all inputs need the same attributes and indexing: call `toNonIndexed()` first), `three/addons/postprocessing/{EffectComposer,RenderPass,UnrealBloomPass,OutputPass}.js`.
- Colour: `renderer.outputColorSpace = SRGBColorSpace`, `ACESFilmicToneMapping`; canvas textures need `colorSpace = SRGBColorSpace`. `new Color('#hex')` converts sRGB to linear.
- Physically based lights: `PointLight(color, intensity, distance, decay=2)`. Scaling a group does not scale light distance or intensity: intensity scales with distance squared.
- Ahead-of-time work: `renderer.compileAsync(scene, camera)` (only where `KHR_parallel_shader_compile` exists, else `compile`), `renderer.initTexture(tex)`, and one render with `frustumCulled = false` on everything.
- `renderer.info.autoReset = false` and `info.reset()` per frame to read calls/triangles.
- Points sized in world units: `gl_PointSize = worldSize * projectionMatrix[1][1] * viewportHeightPx * 0.5 / -mvPosition.z`.
- Off-axis lens shift (subject left/right of centre without rotating the camera): after `updateProjectionMatrix()`, set `projectionMatrix.elements[8] = -shiftX`, `[9] = -shiftY`, then refresh `projectionMatrixInverse`.

## GSAP 3.15 + ScrollTrigger

- `gsap.registerPlugin(ScrollTrigger)`; `ScrollTrigger.config({ ignoreMobileResize: true })`.
- Pinned chapter: `ScrollTrigger.create({ trigger, start: 'top top', end: () => '+=' + innerHeight * 3, pin: true })`.
- Media contexts: `gsap.matchMedia().add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)', reduce: '(prefers-reduced-motion: reduce)' }, ctx => { …; return cleanup })`.
- One loop: `gsap.ticker.add(fn)`; the conductor and the 3D frame run inside it.

## Lenis 1.3 with ScrollTrigger

```ts
const lenis = new Lenis({ lerp: 0.1, autoRaf: false, anchors: false, syncTouch: false });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000), false, true); // prioritised
gsap.ticker.lagSmoothing(0);
```

Start Lenis after the load moment; native scroll works before it. Skip it entirely under reduced motion.

## Vite 8

- `--base /repo/path/` for sub-path hosting; in `index.html` use `%BASE_URL%` for URLs inside inline scripts and `<noscript>`; in code use `import.meta.env.BASE_URL`.
- `define: { __TEST_HOOKS__: JSON.stringify(mode !== 'production') }` keeps test hooks out of production.
- Raw shader imports: `import frag from './x.frag.glsl?raw'`.
