# Tokenometer launch website: specification

Status: v3 (merged build) · 2026-11-29 · See section 12 for what changed from the video-pipeline build.

This spec describes a single-page, scroll-driven 3D launch site for **Tokenometer**, a small glowing cube that sits on a desk and shows how many AI credits are left. Scrolling moves a camera around the cube. The glow goes from calm green at the top of the page to urgent red at the bottom, and the page ends with a waitlist form.

Toolkit used to write this spec, and to be used during the build:

| Need | Tool | Used for |
|---|---|---|
| Design system | `example-skills:frontend-design` | Section 5, produced first and reviewed against generic defaults |
| 3D world | `build-threejs-scroll-worlds`, `threejs`, `light-a-threejs-workspace`, `3d-metal-material`, `control-camera-lenses`, `3d-retina-resolution`, `webgl-3d-object` | Sections 3 and 6 |
| Motion | `cinematic-gsap-lenis-motion-system`, `gsap-scrolltrigger-storytelling`, `scroll-progress-timeline` | Section 4 |
| Current API docs | Context7 MCP | Checked Lenis–ScrollTrigger sync and Three.js addon paths for this spec; check again before writing each module |
| Browser testing | Playwright (`@playwright/test`), `example-skills:webapp-testing` | Section 8 |
| Performance profiling | Chrome DevTools MCP (`performance_start_trace`, `lighthouse_audit`, `emulate`) | Sections 6 and 9 |
| Repo and deploy | GitHub MCP, Vercel MCP | After the build (both still need sign-in) |

Facts marked **[confirm]** are placeholders invented for this spec (hardware numbers, prices, dates). They must be replaced with real values before launch.

---

## 1. Concept and story

### 1.1 The subject, the audience, the one job

- **Subject:** an object, not an app. A 58 mm cube with a matte anodised shell and a front screen. Its whole body glows to show how much AI budget is left.
- **Audience:** developers and team leads who pay for Kiro, AWS Bedrock and GitHub Copilot, and who have been caught out by running out mid-task.
- **Primary job:** get the visitor to join the waitlist. Secondary job: make them trust a device that is connected to their AI accounts.

### 1.2 The big idea: the page is a room lit by the cube

The page has no fixed accent colour. The only light in the room comes from the cube, so the cube's glow sets the accent colour, the tint of the room and the colour of the waitlist button. As the visitor scrolls, the credits on the screen run down and the glow moves from mint green, through sodium amber and orange, to red. By the time the visitor reaches the waitlist, the cube is nearly empty and pulsing. The scroll *is* a billing cycle running out.

One value drives all of this: `glow` ∈ [0, 1], set from scroll position (section 4.3) through a C1 monotone curve over the chapter keys, and read from the same damped value by the cube and the page, so the button, rail and legend change colour in step with the light in the scene. It feeds the cube's shader, the room's colour, a CSS custom property `--glow-color`, and the credit numbers on screen.

### 1.3 The scroll journey

The camera always looks at the same cube on the same desk. One persistent world, using the "layered reveal" approach from `build-threejs-scroll-worlds`: the place stays the same, while light, camera and screen state change.

| # | Chapter id | What the visitor sees | Camera | Glow | Screen shows |
|---|---|---|---|---|---|
| 0 | `wake` | Darkness. The cube's screen flickers on, then its glow spills across the desk. The headline sits in that light. | Low, front, three-quarter view, 1.1 m away, slightly below the cube's eyeline | 0.00 mint | Kiro, 84% |
| 1 | `tilt` | The cube tips left, forward and right. Each tilt switches the account on screen. | Orbits from the left side to the front to the right side, close up (0.45 m) | 0.00 → 0.25 | Kiro 84% → Bedrock $212 left of $300 → Copilot 1,140 of 1,500 premium requests |
| 2 | `glow` | The credits drain and the colour shifts. A reminder ring pulses: "Resets in 3 days". | Pulls up to a top-down 45° angle so the glow pool on the desk is readable | 0.25 → 0.70 | Copilot 1,140 → 310; "Resets in 3 days" |
| 3 | `path` | Pull back. A thin line of light runs from a GitHub Action, to a relay, to a phone, then over Bluetooth to the cube. | Wide shot, 2.4 m, the cube lower-right; the four stations float as small lit forms on the desk plane | 0.70 → 0.75 | Pulses once as each packet arrives |
| 4 | `trust` | The cube turns to show its back plate engraved with an opaque device ID; a crossed-out key symbol fades on the screen. | Rear three-quarter view, 0.7 m | 0.75 → 0.80 | `tkm_7f3a…c91e` (opaque ID) |
| 5 | `specs` | The cube lifts and lies on its side; the base plate shows the USB-C port and charging contacts; a battery bar fills. | Low side view, desk height | 0.80 → 0.88 | Battery 100%, "about 3 weeks" **[confirm]** |
| 6 | `faq` | Quiet. The cube is small on the left of the frame, dim, idling. | Wide, calm, slow drift | 0.88 → 0.94 | Copilot 9% |
| 7 | `waitlist` | The cube faces the visitor, red, pulsing once every 2.4 s. The form sits in its light. | Front, eye level, 0.9 m, matches chapter 0 so the story closes the loop | 0.94 → 1.00 red | "6% left · resets in 3 days" |

Chapter 7 deliberately repeats chapter 0's framing. The same cube, the same angle, now nearly empty. The visual rhyme is the closing argument.

Example numbers (84%, $212 of $300, 1,140 of 1,500) are illustrative and must not be read as real provider prices. **[confirm]** final copy with the provider's real units.

---

## 2. Sections

Each section is a semantic `<section>` with an `id` that matches its chapter id, a real heading and all of its content in HTML. The canvas sits behind as a fixed layer. If WebGL fails, every section must still read correctly as a plain document.

Copy follows the frontend-design writing rules: sentence case, plain verbs, no all-caps labels, no arrows appended to links, buttons that say exactly what they do.

### 2.1 Hero: `#wake`

- **H1:** "Know what's left before it runs out."
- **Body (one line):** "Tokenometer is a small cube for your desk that glows with your remaining AI credits."
- **Actions:** primary button "Join the waitlist" (jumps to `#waitlist` via Lenis `scrollTo`, native anchor without JS); secondary text link "See how it works" (to `#path`).
- **Load moment (the page's one orchestrated non-scroll animation):** see 4.4.
- **Scroll cue:** a 1 px vertical line under the actions that fills with `--glow-color` for the first 8% of scroll, then fades out. No bouncing chevron.

### 2.2 Tilt to switch: `#tilt`

- **H2:** "Tip it to switch accounts."
- Pinned for **300vh** on desktop and 240vh on mobile. Three beats, one per account. Each beat has a short DOM caption that swaps in place (cross-fade, no slide):
  1. **Kiro** — "Tip left for Kiro. See credits left this month."
  2. **AWS Bedrock** — "Tip forward for Bedrock. See budget left across your models."
  3. **GitHub Copilot** — "Tip right for Copilot. See premium requests left."
- **Account switcher (DOM mirror):** a three-option radio group (`role="radiogroup"`) under the caption. Choosing an option scrolls to that beat, so keyboard and screen reader users can drive the same state. The selected option shows a 2 px underline in `--glow-color`.

### 2.3 Glow and reset reminders: `#glow`

- **H2:** "The colour tells you before the number does."
- **Body:** "Green means plenty. Amber means pace yourself. Red means you will run out before the reset."
- **Glow legend:** a horizontal bar showing the ramp, with three plain-language stops: "Plenty", "Pace yourself", "Running out". A marker on the bar follows the live `glow` value as you scroll.
- **Reset reminder:** a badge "Resets in 3 days" with a ring that pulses on the 3D cube and in the DOM badge (section 4.3, beat 2c). Caption: "Three days before a reset, it pulses once an hour so you can plan the rest of the month." **[confirm]** reminder behaviour.

### 2.4 How it works: `#path`

This is a true sequence, so numbered steps are justified here and nowhere else on the page.

- **H2:** "From your account to your desk in four steps."
- An ordered list `<ol>`. Each item highlights as the light packet in the 3D scene reaches that station (`scroll-progress-timeline` pattern: base line, progress fill, active step).
  1. **GitHub Action** — "A scheduled workflow in your own repository checks your usage every 15 minutes. Your provider keys stay in your GitHub secrets."
  2. **Relay** — "The workflow sends only the numbers, tagged with an opaque device ID, to the Tokenometer relay."
  3. **Phone app** — "The app picks up the latest numbers for your device ID."
  4. **Bluetooth** — "The app passes them to the cube over Bluetooth Low Energy. The cube updates its glow."
- **Link:** "Read the workflow file" → `#faq-workflow` (expands that FAQ item).

### 2.5 Security and privacy: `#trust`

- **H2:** "Your keys never leave GitHub."
- Three short claims, written as a definition list `<dl>` (term + one-sentence explanation). Not cards:
  - **Opaque IDs** — "The relay knows a random device ID and a few numbers. It never sees your name, email or account IDs."
  - **No keys on the device** — "The cube stores numbers to show, nothing else. Losing it exposes nothing."
  - **You own the pipeline** — "The workflow runs in your repository. Delete it and the data stops."
- **Link:** "Read the security notes" (to a `/security` anchor on this page in v1, as an FAQ item).

### 2.6 Specs and battery: `#specs`

- **H2:** "Small enough for any desk."
- A **spec sheet**: a real `<table>` styled like an engraved base plate, two columns (property, value), hairline rows, tabular numerals. Every value is **[confirm]**:

| Property | Value |
|---|---|
| Size | 58 × 58 × 58 mm |
| Weight | 120 g |
| Screen | 1.3 in colour display, 240 × 240 |
| Glow | 12 RGB LEDs behind a frosted shell |
| Battery | 1,200 mAh, about 3 weeks per charge with hourly updates |
| Charging | USB-C, full in 90 minutes |
| Connection | Bluetooth Low Energy 5.3 |
| Works with | Kiro, AWS Bedrock, GitHub Copilot at launch |
| Phone app | iOS 17+, Android 12+ |

- **Battery meter:** a DOM bar that fills from 0 to 100% as the section enters (scrubbed), labelled "About 3 weeks per charge".

### 2.7 FAQ: `#faq`

- **H2:** "Questions."
- Native `<details>`/`<summary>` items: keyboard and screen-reader accessible for free; open and close animate the height with GSAP (respecting reduced motion). At least these items:
  1. "Which AI services does it support?"
  2. "Do I need to give Tokenometer my API keys?" (No: keys stay in GitHub secrets.)
  3. `#faq-workflow` "What does the GitHub workflow look like?" (short YAML excerpt in a `<pre>`, as placeholder text.)
  4. "Does it work without my phone nearby?" (It shows the last numbers it received; the glow dims if data is older than 6 hours.) **[confirm]**
  5. "How long does the battery last?"
  6. "When does it ship and how much will it cost?" **[confirm]**
  7. "Can a team share one?" **[confirm]**
- Opening an item via a hash in the URL (`#faq-workflow`) opens it and scrolls to it.

### 2.8 Waitlist: `#waitlist`

- **H2:** "Get one before yours runs out."
- **Body:** "Join the waitlist and we'll email you once, when pre-orders open."
- **Form** (`<form novalidate>` with custom validation layered on top of native constraints):

| Field | Type | Rules | Error message (shown under the field, linked with `aria-describedby`) |
|---|---|---|---|
| Email | `email`, `autocomplete="email"`, required | Trimmed; must match a practical email pattern (one `@`, a domain with a dot, no spaces); ≤ 254 chars | Empty: "Enter your email address." Invalid: "Enter an email address like name@example.com." |
| Which tools do you use? | Checkbox group: Kiro, AWS Bedrock, GitHub Copilot, Something else | Optional | — |
| Hidden honeypot | `text`, `name="company"`, visually hidden, `tabindex="-1"`, `autocomplete="off"` | Must be empty; if filled, return fake success and do not store | — |

- **Button:** "Join the waitlist". While sending: label becomes "Joining…", button `aria-disabled="true"`, double submits blocked.
- **Validation timing:** validate a field on blur and on submit. Once a field has shown an error, re-validate on every input so the error clears as soon as it is fixed. On a failed submit, move focus to the first invalid field.
- **Success:** the form is replaced by a status message in an `aria-live="polite"` region: "You're on the list. We'll email {email} when pre-orders open." The cube does one celebratory "refill" flash (glow sweeps back to mint for 900 ms, then returns to red). Reduced motion: no flash.
- **Errors from the server:**
  - 409 already registered: "That email is already on the list." (treated as success-like, neutral tone)
  - 422: show the server's field error under the field.
  - 429: "Too many attempts. Try again in a minute."
  - network or 5xx: "We couldn't add you. Check your connection and try again." Form keeps its values.
- **Endpoint:** `POST /api/waitlist` with JSON `{ email, tools[], company }` → `201 { ok: true }`. Implemented as a Vercel Function (`api/waitlist.ts`) that re-validates on the server, rate-limits per IP (5 per 10 minutes) and writes through a `WaitlistStore` interface. **Open decision:** which store is behind it (Vercel KV/Upstash Redis, a Resend audience, or a Google Sheet). Local dev and tests use an in-memory store.
- **Without JavaScript:** the form has `action="/api/waitlist" method="post"`. The function also accepts `application/x-www-form-urlencoded` and answers a non-JSON request with a 303 redirect to `/#waitlist-thanks` (success) or `/#waitlist-error` (failure). Both targets are static messages already in the page and shown with `:target`.
- **Footer** (below the form): product name, "© 2026 Tokenometer", "Privacy" link, "Contact" mailto. The footer must be reachable by keyboard and scroll.

---

## 3. 3D scene

Built with **Three.js** (WebGLRenderer, latest stable at build time, pinned in the lockfile). **No external model files**: every mesh is made in code, every surface uses code-generated textures or shaders. The only external assets are two fonts and one poster image (section 6).

### 3.1 Scale and units

1 unit = 1 metre. Cube edge 0.058. Desk top at y = 0. Camera near 0.01, far 10.

### 3.2 Scene graph

```text
WebGLRenderer (one, alpha: false, antialias on desktop only, toneMapping ACESFilmic, outputColorSpace sRGB)
└─ scene
   ├─ environment
   │   ├─ roomBox        large inverted box, shader-tinted by glow (reads as a dark room catching coloured light)
   │   └─ pmremEnv       code-built "studio" (dark box + 3 emissive window cards, per 3d-metal-material), prefiltered with PMREMGenerator once
   ├─ desk
   │   ├─ deskTop        PlaneGeometry 3 × 1.6, custom walnut shader (procedural grain), receives the glow pool
   │   └─ deskEdge       thin bevelled box for the front edge (catches rim light in wide shots)
   ├─ cubeRig            Group: position, tilt, lift (animated by the conductor)
   │   ├─ shell          RoundedBoxGeometry(0.058, 0.058, 0.058, 4, 0.008), MeshPhysicalMaterial frosted (transmission off on mobile)
   │   ├─ glowCore       slightly smaller rounded box, custom ShaderMaterial: fresnel + inner-volume falloff, colour = glow ramp
   │   ├─ screen         PlaneGeometry inset on the front face, ShaderMaterial sampling a CanvasTexture (screenCanvas)
   │   ├─ backPlate      plane on the rear face, CanvasTexture with engraved opaque ID (chapter 4)
   │   ├─ basePlate      plane on the bottom face, USB-C slot + contacts drawn in code (chapter 5)
   │   └─ resetRing      TorusGeometry around the base, additive ShaderMaterial, pulses in chapter 2 and 7
   ├─ glowPool          plane just above the desk, additive radial-falloff shader, colour = glow, radius follows tilt
   ├─ pathStations      chapter 3 only, visible via conductor: 4 small primitive forms (rounded boxes/cylinders) + labels in DOM
   │   └─ pathLine       TubeGeometry along a CatmullRomCurve3 between stations, shader with a travelling light packet
   └─ lights
       ├─ key            DirectionalLight, cool, low intensity (moonlight through an off-screen window), 1 shadow map
       ├─ glowLight      PointLight at cube centre, colour = glow, intensity animated (the practical light; no shadow)
       └─ fill           HemisphereLight, very low
post (desktop only): EffectComposer → RenderPass → UnrealBloomPass (threshold 0.85) → OutputPass
```

Addon imports (checked against current Three.js docs via Context7):
`three/addons/geometries/RoundedBoxGeometry.js`, `three/addons/postprocessing/EffectComposer.js`, `RenderPass.js`, `UnrealBloomPass.js`, `OutputPass.js`.

### 3.3 Shaders and generated textures

| Element | Technique |
|---|---|
| Glow core | Fragment: `mix(glowColor * 0.35, glowColor * 2.2, fresnel^2.5)` plus a slow 0.4 Hz breathing term (amplitude 4%, off for reduced motion). `uGlow` uniform picks the colour from a 4-stop ramp interpolated in OKLab in GLSL so the amber middle doesn't go muddy. |
| Screen | 512 × 512 `CanvasTexture` redrawn only when its content changes (not every frame): account icon, big number set in the display face, label, reset text. Shader adds a subtle pixel grid (1 px lines at 240 × 240 equivalent) and a 3% scanline flicker during the wake moment only. |
| Walnut desk | Procedural grain: domain-warped value noise along the X axis, two-tone (`#3A2A1F` / `#22180F`), roughness 0.55–0.7 varying by grain. Glow pool added in the same shader as `glowColor * falloff(dist) * uPoolIntensity`, so the desk truly takes the colour. |
| Glow pool | Separate additive plane on mobile (cheaper than lighting the desk shader per-pixel with the point light). |
| Room tint | `roomBox` shader: base `#1C1612`, mixed 6–10% towards the glow colour by height, so walls catch coloured spill. |
| Path line | Tube shader: base 15% opacity, a moving gaussian "packet" at `uPacket` ∈ [0,1] that brightens to 100%. |
| Opaque ID plate, base plate | `CanvasTexture`, engraved look via 1 px offset light/dark text, drawn once. |

### 3.4 Camera path tied to scroll

- Follow `build-threejs-scroll-worlds`: **native scroll is the source of truth**; a conductor turns `scrollY` into a fractional chapter value (e.g. `2.35`). Camera endpoints live in a `chapters` data file (`src/scene/chapters.ts`), with `position`, `target`, `fov`, `roll`, and a `mobile` override per chapter.
- Interpolate between endpoints with a Catmull–Rom spline through camera positions (smooth orbit), and linear interpolation for targets and FOV, parameterised by chapter progress, not arc length.
- **One continuous camera move (revised 2026-11-29).** Scroll maps to the chapter value through a single C1 monotone cubic (`src/motion/spline.ts`), not a separate linear map per section. Its knots sit where each chapter's copy is at rest (desktop: halfway through the part of the section taller than the viewport; phones: the section top; tilt: the three beat centres), and the tangent at each knot is scaled by 0.5 (tilt beats 0.65, last key 0), so the camera lingers on each composed shot and glides between them without any speed jump at a section boundary. Measured with `scripts/continuity-probe.js`: the largest step-to-step change in camera speed is 8% of peak (it was 75% at the wake/tilt boundary).
- **In-between keys** (`at` in `chapters.ts`) only shape a move and are skipped by calm mode. One exists, at 4.5: it carries the cube high and small across the top of the frame between trust (cube left) and specs (cube right), so it never passes over either block of copy.
- Two values: `target` (exact, from scroll; used for DOM state, tests and accessibility) and `smooth` (damped with λ = 5.2 per second; used for the camera only). Reduced motion: `smooth = target`.
- `scrollWeight` per chapter controls dwell: wake 1.0, tilt 3.0 (pinned), glow 1.5, path 2.0, trust 1.0, specs 1.0, faq 1.2, waitlist 1.0.
- **Pointer parallax** (desktop, fine pointer only): ±1.5° yaw, ±1° pitch, damped, blended out during the tilt pin and when focus is inside the form.
- **Mobile composition:** on portrait viewports, every chapter has a pulled-back position and FOV +8°, and the cube sits in the top 55% of the frame so copy fits below it.

### 3.5 Interactions beyond scroll

- **Cube hover** (desktop): the glow brightens 12% and the screen shows a tiny "tip me" hint. Raycast against a simple box proxy, not the rounded mesh.
- **Cube click/tap** in chapter 1 advances to the next account (same as the DOM radio group). All 3D interactions have a DOM equivalent; the canvas is `aria-hidden="true"`.
- No orbit controls: scroll owns the camera.

---

## 4. Motion

### 4.1 Libraries and wiring

- **GSAP** with **ScrollTrigger** for every scroll-linked animation. No IntersectionObserver-based animation, no CSS scroll-timeline.
- **Lenis** for smooth scrolling, driven by GSAP's ticker so both share one frame loop (pattern confirmed against current Lenis docs via Context7):
  - `new Lenis({ lerp: 0.1, autoRaf: false, anchors: true })`
  - `lenis.on('scroll', ScrollTrigger.update)`
  - `gsap.ticker.add(t => lenis.raf(t * 1000))`; `gsap.ticker.lagSmoothing(0)`
  - The Three.js render runs in the same `gsap.ticker` callback, after Lenis, so camera, DOM and scroll update in the same frame.
- Touch devices: Lenis leaves native touch scrolling alone (no `syncTouch`), so momentum feels like the platform.
- `gsap.matchMedia()` holds three contexts: `desktop`, `mobile`, `reduce` (`prefers-reduced-motion: reduce`). Every timeline is created inside a context so it is torn down and rebuilt when the context changes.
- Global defaults: `gsap.defaults({ ease: 'power3.out', duration: 0.8 })`.

### 4.2 Motion grammar

- **Scroll-linked = linear.** Anything scrubbed by scroll uses `ease: 'none'` with `scrub: 1` (1 s catch-up). Camera smoothing comes from the conductor damping, not from easing curves.
- **Triggered = eased.** Captions, step highlights and status messages play once on a trigger with `power3.out`; exits with `power2.in` at 60% of the entry duration.
- **No fade-and-slide-up on every section.** Section headings do not animate in; they are present and readable. Motion is saved for the cube, the caption swaps, the step highlights and the form feedback.
- **One pulse cadence everywhere:** the reset reminder period is 2.4 s, `sine.inOut`, used both in 3D and in the DOM badge.

### 4.3 Per-section timeline

`p` = progress through that section's ScrollTrigger (0–1). Start/end use ScrollTrigger notation.

| Section | Trigger | Scroll-linked (scrub 1, ease none) | Triggered tweens |
|---|---|---|---|
| **wake** | `top top` → `bottom top` | Camera rises 4 cm and dollies 10 cm closer; scroll-cue line fills `p` 0–0.4 | Load moment (4.4) runs once before scroll is enabled |
| **tilt** | pin, `top top` → `+=300%` (mobile `+=240%`) | `p` 0–0.33: cube rolls −22° on Z (tip left), camera orbits to left side. `p` 0.33–0.66: roll back to 0, pitch +18° on X (tip forward), camera to front. `p` 0.66–1: pitch back, roll +22° (tip right), camera to right. Glow 0 → 0.25. | Screen redraws at each third with a 220 ms flip on the screen texture (`power2.inOut`); caption cross-fade 350 ms; radio state updates |
| **glow** | `top 60%` → `bottom 40%` | Camera rises to 45° overhead. `glow` 0.25 → 0.70. Copilot number counts down 1,140 → 310 (integer snap). Legend marker follows `glow`. | At `p` = 0.75: reset ring pulse starts (2.4 s loop, scale 1 → 1.18, opacity 0.9 → 0, `sine.inOut`); DOM badge mirrors it. Stops when the section leaves. |
| **path** | `top 70%` → `bottom 30%` | Camera pulls back to wide. Path packet `uPacket` 0 → 1. Stations brighten in order at packet 0.12, 0.38, 0.64, 0.9. | At each station: `<li>` becomes active (fill line grows, text from Dust to Linen, 400 ms); cube does one short glow blink (150 ms up, 450 ms down) when the packet reaches it. |
| **trust** | `top 70%` → `bottom 30%` | Cube yaws 160° to show the back plate; camera moves to rear three-quarter view. Glow 0.75 → 0.80. | Key-crossed icon on screen fades in 500 ms at `p` 0.5. `<dt>` items get no animation (stay still while the camera makes its largest move, per skill). |
| **specs** | `top 70%` → `bottom 30%` | Cube lifts 3 cm and rolls 90° onto its side (`p` 0–0.6), base plate faces camera. Battery bar 0 → 100% while the meter itself scrolls into view (`top bottom` → `bottom 88%` of the meter), so it reads full when the sheet is at rest (it read 27–33% there before). | None |
| **faq** | `top 80%` → `bottom 20%` | Camera drifts wide, cube to the left third, glow intensity ×0.6 (idle) | `<details>` open/close: height tween 350 ms `power2.out`, content opacity 0 → 1 over the last 200 ms |
| **waitlist** | `top 80%` → `bottom bottom` | Camera returns to the chapter-0 framing; glow 0.94 → 1.0 | When in view: idle pulse every 2.4 s. On success: refill flash 900 ms (`power2.out` up to mint, `power2.in` back). Error message: fade-in 200 ms, no shaking. |

### 4.4 Load moment (the single orchestrated non-scroll animation)

Total 1.6 s from first WebGL frame. Lenis starts at the end (page stays scrollable natively during it):

| t (ms) | What happens | Ease |
|---|---|---|
| 0 | Room black, cube shell faintly visible from the key light | — |
| 0–450 | Screen flickers on: 3 irregular brightness steps (0.2, 0.05, 0.6), then 1.0 | steps |
| 450–1050 | Glow core rises from 0 to full; the glow pool spreads across the desk (radius 0 → 1) | `power2.out` |
| 900–1500 | H1 and body fade from 0 to 1 opacity (no movement), lit text colour shifts from Dust to Linen | `power1.out` |
| 1200–1600 | Buttons fade in | `power1.out` |

If WebGL is slow to start (> 1.2 s after DOMContentLoaded), the DOM text fades in immediately on its own over the poster image; the cube wake plays later without holding the text back.

### 4.5 Reduced motion

When `prefers-reduced-motion: reduce` matches:

- Lenis is not created; native scroll only.
- No scrubbing. The conductor snaps `smooth = target`, and the camera **jumps to the nearest chapter endpoint** with a 200 ms opacity cross-fade on the canvas rather than flying.
- No load flicker; the cube starts lit, the text is visible at once.
- No pulses, no breathing, no refill flash, no pointer parallax. The "Resets in 3 days" badge is shown static with a solid ring.
- The glow **colour still changes**, in steps per chapter, because it carries meaning. Credit numbers jump to each chapter's value without counting.
- The tilt section is not pinned; its three beats become three stacked blocks, each switching the cube's screen when it enters.
- `<details>` open instantly.

---

## 5. Design system (produced with `frontend-design`)

### 5.1 First-pass plan

- **Colour:** near-black background, a bright green accent that turns red, white text.
- **Type:** a geometric grotesk for headings, a monospace face for numbers and small labels.
- **Layout:** centred hero, then alternating left/right feature rows with a card per feature, a 3-column spec grid of cards, an FAQ accordion, a centred form.
- **Principles:** dark and premium, glow does the work.

### 5.2 Review against the brief, and what changed

The first pass is the generic dark-tech-launch page. Checked against the skill's list of defaults:

| Default it fell into | Why it's generic | Revision |
|---|---|---|
| Near-black + one acid-green accent (default #2) | It's what any "glowing gadget" prompt produces, and tinted near-black (#0B0B0B) is a known tell | The background is a **warm walnut-dark room** (`#1C1612`), the colour of a desk at night, not a neutral void. The accent is not one colour but a **ramp that the scroll walks through**, and it tints the room. The green is a soft phosphor mint, not acid. |
| Monospace for numbers and small labels (default #5) | Mono-for-data shows up regardless of subject | Numbers are set in a **condensed industrial display face** that echoes the cube's screen and the engraved base plate. No monospace anywhere except the one YAML excerpt in the FAQ, where it is real code. |
| Feature cards, 3-column spec cards (default #4) | Same rounded card, same shadow, content chopped to fit | Features are told by the **cube itself**, with one caption at a time. Specs are a **datasheet table** like an engraved plate. Trust is a definition list. The **only raised panel on the page is the waitlist form**, so it reads as the destination. |
| Centred everything | Not tied to the subject | Copy is **left-aligned in a column on the opposite side from the cube** in each chapter, so text and object share the frame like a product photo with a caption. Only the hero and the waitlist centre on the cube, because they are the two front-facing "portrait" shots. |
| Eyebrow labels above headings, "01 / 02" markers everywhere | Template chrome | No eyebrows. Numbering is used only in "How it works", which really is a sequence. |

### 5.3 Principles

1. **The cube is the only light.** All accent colour comes from `--glow-color`. Nothing on the page glows that the cube hasn't lit.
2. **Spend boldness once.** The memorable thing is the cube and its draining glow. Type, layout and UI stay quiet and disciplined around it.
3. **Read like an instrument.** Numbers are big, condensed and tabular. Labels are plain sentence case. The page should feel like reading a well-made gauge.
4. **One caption at a time.** While the camera moves, a single short block of text explains what you're looking at.

### 5.4 Colour palette

Base:

| Token | Hex | Role |
|---|---|---|
| `--night-walnut` | `#1C1612` | Page background, the room |
| `--shell` | `#2A221C` | Raised surface (waitlist panel, focus backgrounds), the cube's anodised shell colour |
| `--grain` | `#3A2E25` | Hairlines, table rules, input borders |
| `--linen` | `#E6DFD3` | Primary text |
| `--dust` | `#9C9286` | Secondary text, inactive steps, captions |

Glow ramp (the cube; a C1 monotone cubic per OKLab channel through the four stops, so the colour passes through each stop exactly with no visible change of speed at a stop; drives `--glow-color`):

| Stop | `glow` | Token | Hex | Meaning |
|---|---|---|---|---|
| Plenty | 0.00 | `--glow-plenty` | `#5FD6A0` | Phosphor mint |
| Pace yourself | 0.45 | `--glow-pace` | `#E8C547` | Sodium amber |
| Low | 0.70 | `--glow-low` | `#F08A3C` | Ember orange |
| Running out | 1.00 | `--glow-out` | `#F2555A` | Signal red |

Functional: error text uses `--glow-out` plus an icon and text (never colour alone). Success uses `--glow-plenty`.

**Contrast (computed, WCAG 2.2):**

| Pair | Ratio | Passes |
|---|---|---|
| Linen on Night walnut | 13.6 : 1 | AAA |
| Dust on Night walnut | 5.9 : 1 | AA body |
| Dust on Shell | 5.1 : 1 | AA body |
| Night walnut on Plenty (button text) | 9.9 : 1 | AAA |
| Night walnut on Pace | 10.7 : 1 | AAA |
| Night walnut on Low | 7.3 : 1 | AAA |
| Night walnut on Running out | 5.3 : 1 | AA body |
| Plenty / Running out as text on Night walnut | 9.9 / 5.3 : 1 | AA body |

Copy that sits over the 3D scene gets a local scrim (radial gradient of `--night-walnut` at 0 → 70% opacity behind the text block) so contrast holds whatever the camera is showing. This is checked by automated contrast tests on screenshots at every chapter (section 8).

### 5.5 Typefaces

Two families, clearly different, both under the SIL Open Font License, **self-hosted** as subsetted WOFF2 via Fontsource (no third-party font requests):

| Role | Typeface | Why |
|---|---|---|
| Display, numbers, the cube's screen | **Big Shoulders Display** (variable, 600–800 used) | Condensed and industrial, like a gauge face or engraved plate. Big numbers fit in the cube's small screen and in tight columns. |
| Body, UI, forms | **Atkinson Hyperlegible Next** (400, 700) | Humanist and very legible at small sizes on a dark background. Distinct letterforms help email addresses and numbers in forms. |

Numerals: `font-variant-numeric: tabular-nums lining-nums` wherever numbers change (screen, counters, spec table, battery bar).

Display headlines are set tight and large so the type itself is part of the composition. The hero H1 breaks onto three lines on desktop ("Know what's left / before it / runs out.") and sits low in the frame under the cube, lit by its glow (text colour shifts with `--glow-color` mixed 15% into Linen). No single word is picked out in another colour or style.

### 5.6 Type scale

A classical scale (Bringhurst), in rem at a 16 px root. Display steps use `clamp()` between mobile and desktop.

| Token | Size (mobile → desktop) | Line height | Family / weight | Tracking | Use |
|---|---|---|---|---|---|
| `--step-display` | clamp(3.5rem, 7.5vw, 6.5rem) = 56 → 104 px | 0.92 | Big Shoulders 800 | −0.01em | Hero H1 (was 128 px max; the headline crowded the cube out of the hero, see 11.1) |
| `--step-h2` | clamp(2.25rem, 5vw, 4.5rem) = 36 → 72 px | 0.98 | Big Shoulders 700 | 0 | Section headings |
| `--step-number` | clamp(3rem, 7vw, 6rem) = 48 → 96 px | 1.0 | Big Shoulders 700 | 0.01em | Big readouts (counters, battery) |
| `--step-h3` | 1.5rem = 24 px | 1.2 | Atkinson 700 | 0 | Step titles, FAQ questions, dl terms |
| `--step-lead` | 1.3125rem = 21 px | 1.5 | Atkinson 400 (700 for FAQ questions) | 0 | Hero body, section intros, FAQ questions |
| `--step-body` | 1.125rem = 18 px | 1.6 | Atkinson 400 | 0 | Body |
| `--step-small` | 0.875rem = 14 px | 1.5 | Atkinson 400 | 0.01em | Captions, form hints, footer |

Measure: body copy 34–64 characters per line (`max-width: 36rem`); captions over the scene ≤ 28rem.

### 5.7 Spacing and layout

- **Base unit 8 px.** Scale: `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 24, `--space-6` 32, `--space-7` 48, `--space-8` 64, `--space-9` 96, `--space-10` 144.
- **Grid:** 12 columns, 24 px gutter, max content width 1280 px, page margin `clamp(20px, 5vw, 64px)`.
- **Chapter layout:** copy column spans 5 columns on the side opposite the cube. Which side is stored per chapter in `chapters.ts` (`copySide: 'left' | 'right' | 'center'`), so DOM and camera agree.
- **Section rhythm:** `--space-10` between chapters on desktop, `--space-9` on mobile. Each section sets `min-height: 100svh` (tilt is pinned taller).

```text
Desktop: chapter with cube right         Mobile (390 px): any chapter
┌────────────────────────────────────┐    ┌──────────────────┐
│ H2 (5 col)            ·            │    │                  │
│ caption ≤ 28rem      [ cube in     │    │   [ cube, top    │
│ radio / list          3D, right ]  │    │     55% of the   │
│                                    │    │     frame ]      │
│ ░░ scrim behind copy only ░░       │    │──────────────────│
└────────────────────────────────────┘    │ H2               │
                                          │ caption          │
Hero and waitlist: cube centred, text      │ controls         │
below it, centred, within 40rem           └──────────────────┘
```

**Progress gauge:** a fixed 2 px rail on the right edge (desktop) that drains from full to empty as you scroll, coloured `--glow-color`. It is the page's scroll indicator and doubles as a fuel gauge. Hidden on mobile.

### 5.8 Shape and depth

- Radius hierarchy taken from the cube's own corner (the cube's 8 mm radius ≈ 14% of its edge):
  - `--radius-control` 6 px: inputs, checkboxes, small buttons
  - `--radius-panel` 18 px: the waitlist panel (the only panel)
  - No pills, and no single radius used everywhere.
- **Depth:** the waitlist panel is lifted by light, not by a grey shadow: `background: --shell`, 1 px `--grain` border, and a soft glow `box-shadow: 0 0 80px -20px color-mix(in oklch, var(--glow-color) 35%, transparent)`.

### 5.9 Buttons

| Variant | Look | States |
|---|---|---|
| **Primary** ("Join the waitlist") | Fill `--glow-color`, text `--night-walnut` Atkinson 700 18 px, height 52 px, padding 0 28 px, radius 6 px. No arrow, no icon. | Hover: fill lightens 8% in OKLCH, 120 ms. Active: inset 1 px, darkens 6%. Focus-visible: 2 px Linen outline, 3 px offset. Sending: label "Joining…", `aria-disabled`, 70% opacity. Minimum target 44 × 44. |
| **Secondary** ("See how it works") | Text link, Linen, 1 px underline in `--grain`, 4 px offset | Hover: underline turns `--glow-color`. Focus-visible as above. |
| **Account switcher option** | Text in Dust; selected is Linen with a 2 px `--glow-color` underline | Arrow keys move selection (native radio behaviour). |

Because the primary fill follows the glow, the button turns from mint in the hero to red at the waitlist. Text contrast stays ≥ 5.3 : 1 at every stop (5.4).

### 5.10 Surfaces (instead of cards)

The site avoids a card grid. Allowed surfaces:

| Surface | Used in | Spec |
|---|---|---|
| Caption block | Every scene chapter | No background except the scrim; H2 + ≤ 2 short paragraphs + optional control |
| Step list | How it works | Step numbers (Big Shoulders 700, 24 px, right-aligned) sit in their own 24 px column; the vertical line in `--grain` with a growing `--glow-color` fill runs between that column and the text, so it never crosses a numeral and needs no masking box; active step text Linen, others Dust |
| Definition list | Security | `<dt>` Atkinson 700 24 px, `<dd>` body; 1 px `--grain` rule between pairs |
| Spec sheet | Specs | Table, 1 px `--grain` row rules, property in Dust, value in Linen tabular numerals; max-width 40rem |
| Disclosure | FAQ | `<summary>` full-width, 64 px min-height, set at `--step-lead` 700 (eight questions at 24 px bold read as a wall), a plus that rotates to a cross (180 ms), rule between items |
| Panel | Waitlist only | See 5.8 |
| Checkbox | Waitlist | 20 px box, label Atkinson **400** (only field labels and legends are 700), 44 px row |
| Form field | Waitlist | 52 px height, `--shell` fill, 1 px `--grain` border, radius 6 px; focus: border `--glow-color` + 2 px Linen outline; error: border `--glow-out`, message below with icon |

---

## 6. Performance budget

### 6.1 Targets

| Metric | Mobile (mid-range, e.g. Pixel 6a / Galaxy A54 class) | Desktop |
|---|---|---|
| Frame rate while scrolling | **60 fps sustained** (p95 frame time ≤ 16.7 ms) on the lightweight scene | 60 fps, p95 ≤ 16.7 ms (120 Hz screens: no stutter) |
| Fallback floor | Quality governor holds ≥ 45 fps (≤ 22 ms) before it removes anything authored | — |
| Largest Contentful Paint | ≤ 2.0 s (Lighthouse mobile, simulated Slow 4G) | ≤ 1.2 s |
| Cumulative Layout Shift | ≤ 0.02 | ≤ 0.02 |
| Total Blocking Time | ≤ 150 ms | ≤ 100 ms |
| Lighthouse Performance | ≥ 90 | ≥ 95 |
| Initial JS (before 3D) | ≤ 60 KB gzipped (shell, GSAP, ScrollTrigger, Lenis, form) | same |
| 3D chunk (Three.js + scene), lazy | ≤ 190 KB gzipped | same |
| Fonts | ≤ 90 KB total (2 WOFF2 files, Latin subset, preloaded) | same |
| Poster image | ≤ 45 KB AVIF (with WebP fallback), 1280 px wide | same |
| Total transfer at first load | ≤ 400 KB | ≤ 450 KB (bloom shaders) |
| Draw calls | ≤ 30 | ≤ 60 |
| Triangles | ≤ 40 k | ≤ 120 k |
| Shadow-casting lights | 0 (baked contact shadow texture drawn in code) | 1 |
| DPR cap | 1.5 | 2.0 |

### 6.2 Lightweight mobile scene

Picked by `src/scene/quality.ts` from `(pointer: coarse)`, viewport width < 900 px, `navigator.hardwareConcurrency ≤ 4` or a first-second frame test:

| Feature | Desktop | Mobile |
|---|---|---|
| Post-processing | Bloom via EffectComposer | None. Glow look comes from the fresnel core shader + additive glow pool + a camera-facing halo sprite |
| Shadows | 1 directional shadow (1024²) | None; contact shadow is a radial gradient decal drawn once |
| Shell material | MeshPhysicalMaterial (clearcoat, sheen) | MeshStandardMaterial |
| Desk shader | Procedural grain + lit by point light | Same grain, baked into a 512² CanvasTexture once at start; glow pool is a separate additive plane |
| Antialias | MSAA on | Off; DPR 1.5 handles it |
| RoundedBox segments | 4 | 2 |
| Path tube segments | 160 | 64 |
| Environment | PMREM studio (generated once) | Same, at 64² instead of 256² |

### 6.3 Fast first load

1. **HTML-first:** all section copy, the form and the poster image are in the initial HTML. The page is readable and usable before any JS runs.
2. **Poster:** a pre-rendered still of the chapter-0 frame (generated from our own scene by a build script using Playwright, so it matches exactly) shown as the canvas background until the first WebGL frame. It is the LCP image unless the H1 is larger.
3. **Code splitting:** `main.ts` loads the shell, motion and form. `scene/` (with Three.js) is a dynamic `import()` started right after first paint, with `<link rel="modulepreload">`.
4. **Fonts:** both WOFF2 files preloaded, `font-display: swap`, metric-matched fallbacks (`size-adjust`) to keep CLS ≈ 0.
5. **Shader compile:** call `renderer.compile(scene, camera)` behind the poster, before the cross-fade, so the first scroll never stutters.
6. **Runtime hygiene:** clamp `dt` to 1/30 s after stalls; pause the render loop on `document.hidden` and when the canvas is scrolled out of view (footer); redraw the screen `CanvasTexture` only on content change.
7. **Quality governor:** rolling 2 s average frame time > 18 ms → step DPR down (2.0 → 1.5 → 1.25 → 1.0), then disable bloom, then shadows. Never remove the cube, desk, glow or path.
8. **WebGL failure:** no WebGL, or context lost and not restored within 2 s → keep the poster, swap it for a per-chapter still (8 small AVIFs, lazy-loaded) as the visitor scrolls. All content still works.

---

## 7. Accessibility

Target: **WCAG 2.2 AA**.

### 7.1 Readable contrast

- All text pairs are in 5.4. Body text ≥ 4.5 : 1; large text ≥ 3 : 1; UI component borders and focus indicators ≥ 3 : 1 against neighbours.
- Copy over the scene sits on a local scrim; automated checks run on screenshots at every chapter.
- Meaning never relies on colour alone: the glow state is also written ("Plenty", "Pace yourself", "Running out"), and form errors have text and an icon.
- Text resizes to 200% without loss; layout reflows at 320 px width with no horizontal scroll.

### 7.2 Keyboard navigation

- First focusable element is a **"Skip to waitlist"** link, visible on focus.
- Tab order follows the document order: header actions → account switcher → how-it-works link → FAQ summaries → form fields → submit → footer links. Nothing on the canvas is focusable (`aria-hidden="true"`, `tabindex="-1"`).
- All interactions available by keyboard: account switcher (arrow keys), FAQ (Enter/Space on `<summary>`), form (native), anchors. Lenis `anchors: true` keeps hash links working; focus moves to the target heading (`tabindex="-1"` on headings).
- Focus-visible style: 2 px Linen outline with 3 px offset on every interactive element, never removed.
- When Lenis is active, keyboard scrolling (Space, Page Down, arrow keys, Home/End) must still work and move the story.
- No keyboard traps; the pinned tilt section scrolls past normally.

### 7.3 Screen readers and semantics

- Landmarks: `<header>`, `<main>`, `<footer>`; one `<h1>`, then `<h2>` per section, `<h3>` inside.
- The canvas has `aria-hidden="true"`. Its meaning is fully mirrored by DOM text (captions, the credit value in each beat, step states).
- Live credit changes on screen are **not** announced (they'd be noise); the active account and step changes update `aria-current` / radio state only.
- Form: every input has a `<label>`; errors linked with `aria-describedby` and `aria-invalid="true"`; the success message lives in an `aria-live="polite"` region.
- `lang="en"`, descriptive `<title>`, meta description.

### 7.4 Calm version for reduced motion

See 4.5. Summary: no smooth scroll, no camera flights (snap + 200 ms fade), no pulses, no flicker, no counters, glow colour changes in steps, all content and all interactions intact. Also honoured: `prefers-reduced-transparency` removes the scrim blur (if any) and uses a solid scrim.

---

## 8. Tech

### 8.1 Stack

| Layer | Choice |
|---|---|
| Build | **Vite** (latest stable), **TypeScript** in `strict` mode, ES2022 target |
| UI | Plain HTML + TypeScript modules, no framework (smaller first load, fewer layers between scroll and render). Note: the `beam-glow-states` skill targets React, so it is not used. |
| 3D | `three` (+ `three/addons`) |
| Motion | `gsap` (core + ScrollTrigger; free for commercial use), `lenis` |
| Fonts | `@fontsource-variable/big-shoulders-display`, `@fontsource/atkinson-hyperlegible-next` (subset at build) |
| Backend | One Vercel Function `api/waitlist.ts` |
| Lint/format | ESLint (typescript-eslint), Prettier |
| Tests | `@playwright/test`, `@axe-core/playwright`, Vitest for pure logic (validation, ramp maths, conductor) |
| Deploy | Vercel (via Vercel MCP once signed in), preview deploy per branch |

All versions are pinned in `package-lock.json`. Before writing each module, check its API with Context7.

### 8.2 File structure

```text
tokenometer-site/
├─ index.html                 all section markup, form, poster <img>, preload links
├─ public/
│  ├─ fonts/                  subsetted WOFF2 (copied by build)
│  ├─ poster/                 hero.avif/.webp + 8 chapter stills (generated)
│  └─ favicon.svg             the cube, drawn in SVG
├─ src/
│  ├─ main.ts                 boot: styles, motion, form, lazy-import scene
│  ├─ styles/
│  │  ├─ tokens.css           colour, type, space, radius tokens (section 5)
│  │  ├─ base.css             reset, typography, focus, scrim
│  │  └─ sections.css         per-section layout
│  ├─ content/
│  │  └─ chapters.ts          single source of truth: id, scrollWeight, copySide, camera (desktop/mobile),
│  │                          glow range, screen states, world values
│  ├─ motion/
│  │  ├─ lenis.ts             Lenis + gsap.ticker wiring
│  │  ├─ conductor.ts         scrollY → fractional chapter (target + smooth), exposes state
│  │  ├─ glow.ts              glow value → OKLCH ramp → --glow-color + shader uniform
│  │  ├─ timelines/           one file per section: wake.ts, tilt.ts, glow.ts, path.ts, trust.ts, specs.ts, faq.ts, waitlist.ts
│  │  └─ reduced.ts           calm-mode behaviour
│  ├─ scene/
│  │  ├─ index.ts             renderer, loop (on gsap.ticker), resize, visibility, context loss
│  │  ├─ quality.ts           device tiering + runtime governor
│  │  ├─ camera.ts            Catmull–Rom rig from chapters.ts
│  │  ├─ world/
│  │  │  ├─ cube.ts           shell, core, screen, plates, ring
│  │  │  ├─ desk.ts           desk top, edge, glow pool, contact shadow
│  │  │  ├─ room.ts           room box, PMREM studio
│  │  │  ├─ path.ts           stations, tube, packet
│  │  │  └─ lights.ts
│  │  ├─ shaders/             glowCore.glsl, screen.glsl, walnut.glsl, pool.glsl, room.glsl, path.glsl, oklab.glsl
│  │  ├─ textures/
│  │  │  ├─ screenCanvas.ts   draws the cube's screen states
│  │  │  └─ plates.ts         opaque-ID plate, base plate
│  │  └─ post.ts              desktop bloom chain
│  ├─ ui/
│  │  ├─ accountSwitcher.ts
│  │  ├─ faq.ts
│  │  ├─ progressRail.ts
│  │  └─ waitlist/
│  │     ├─ form.ts           DOM wiring, states, focus management
│  │     ├─ validate.ts       shared rules (also imported by the API)
│  │     └─ client.ts         POST /api/waitlist, error mapping
│  └─ debug/
│     └─ testHooks.ts         exposes read-only state for tests (see 8.3), dev/test builds only
├─ api/
│  └─ waitlist.ts             Vercel Function: validate, honeypot, rate limit, WaitlistStore
├─ scripts/
│  └─ render-posters.ts       Playwright script that captures the poster stills from the real scene
├─ tests/
│  ├─ e2e/                    Playwright specs, one per section + cross-cutting (see 8.3)
│  ├─ unit/                   Vitest: validate, glow ramp, conductor mapping
│  └─ fixtures/               route mocks for /api/waitlist
├─ playwright.config.ts
├─ vite.config.ts
├─ tsconfig.json
└─ SPEC.md
```

### 8.3 Testing every section with Playwright

**Test hooks (no reaching into Three.js internals):**
- `document.documentElement.dataset.chapter` = current exact chapter id.
- `--glow` and `--glow-color` CSS custom properties on `:root`.
- Each section's DOM mirror carries state: `#tilt [data-account]`, `#path li[aria-current="step"]`, `#glow [data-reset-pulse]`.
- In dev/test builds, `window.__tkm` exposes a frozen snapshot `{ chapter, progress, glow, account, quality, fps }`. Stripped from production by Vite `define`.

**Playwright projects** (`playwright.config.ts`):

| Project | Device | Notes |
|---|---|---|
| `desktop-chromium` | 1440 × 900 | Main suite |
| `tablet` | 768 × 1024 | Layout + camera framing |
| `mobile-chromium` | Pixel 7 descriptor (412 × 915, touch) | Lightweight scene expected (`quality = 'mobile'`) |
| `mobile-webkit` | iPhone 14 descriptor (390 × 844) | Safari behaviour |
| `firefox` | 1440 × 900 | Smoke suite only |
| `reduced-motion` | 1440 × 900, `reducedMotion: 'reduce'` | Calm-mode suite |
| `no-webgl` | Chromium launched with `--disable-webgl --disable-webgl2` | Fallback suite |

Scrolling in tests uses `page.mouse.wheel` and `window.scrollTo`, then waits for `__tkm.progress` to settle (`expect.poll`), never fixed timeouts.

**Per-section specs:**

| Spec file | Checks |
|---|---|
| `wake.spec.ts` | H1 text present before JS (test with JS disabled too); poster visible; canvas fades in; load moment finishes ≤ 2 s; "Join the waitlist" scrolls to `#waitlist` and focuses its heading; screenshot at end of load moment |
| `tilt.spec.ts` | Section pins (its top stays at 0 while scrolling through 300vh); at 1/6, 1/2, 5/6 of the pin `data-account` is `kiro`, `bedrock`, `copilot` and the caption matches; choosing a radio option scrolls to that beat; arrow keys change account; screenshots of the three beats |
| `glow.spec.ts` | `--glow` rises monotonically from ≈ 0.25 to ≈ 0.70 across the section (sampled at 5 points); `--glow-color` matches the ramp within ΔE 2; legend marker position tracks `--glow`; reset badge pulses (`data-reset-pulse="on"`) after 75% and stops on leaving |
| `path.spec.ts` | Steps become `aria-current="step"` in order 1→4 as you scroll; scrolling back up reverses them; the "Read the workflow file" link opens `#faq-workflow` |
| `trust.spec.ts` | Three `<dt>`/`<dd>` pairs present with the exact claims; opaque ID text matches the `tkm_` pattern; no email or key-like strings anywhere in the DOM (regex check) |
| `specs.spec.ts` | Spec table has the 9 rows with header cells; battery bar `aria-valuenow` reaches 100 by section end |
| `faq.spec.ts` | Every `<details>` opens/closes with mouse, Enter and Space; loading `/#faq-workflow` opens that item and scrolls it into view |
| `waitlist.spec.ts` | Empty submit → "Enter your email address.", focus on email, `aria-invalid`; `name@` → format error; error clears while typing a valid address; valid submit with mocked 201 → success message in live region includes the email; 409, 422, 429, 500 and network-failure mocks show the right message and keep values; double click sends one request; honeypot filled → no request to store (API unit test) and success shown; Enter key submits |
| `api.spec.ts` | Against `vercel dev` or a local handler: server rejects invalid email (422), oversized body (413), rate limit after 5 (429), honeypot, stores normalised lowercase email |

**Cross-cutting specs:**

| Spec file | Checks |
|---|---|
| `journey.spec.ts` | Full scroll top→bottom and bottom→top: `dataset.chapter` visits all 8 ids in order; fast jump (`scrollTo` bottom) then reload restores the right chapter and glow; resize mid-chapter keeps state |
| `visual.spec.ts` | `toHaveScreenshot` at each chapter endpoint × 3 viewports (desktop, tablet, mobile), canvas masked out for the DOM-only baseline plus one unmasked baseline per chapter with a tolerance (`maxDiffPixelRatio: 0.02`) for GPU noise |
| `a11y.spec.ts` | `@axe-core/playwright` at every chapter with zero serious/critical violations; contrast of caption text measured against the rendered pixels behind it (screenshot sampling) ≥ 4.5 : 1; Tab order matches the list in 7.2; focus outline visible on every stop; 320 px reflow without horizontal scroll; 200% zoom |
| `reduced-motion.spec.ts` | No Lenis instance (`__tkm.lenis === false`); tilt not pinned; no element has a running CSS/GSAP animation after 1 s (`document.getAnimations()` + `gsap.globalTimeline` check); glow still changes per chapter; content identical to the default run |
| `no-webgl.spec.ts` | Poster and chapter stills shown; no console errors; all sections readable; form works |
| `perf.spec.ts` | Chromium only, CPU throttled 4× via CDP, Pixel 7 emulation: scroll the whole page over 12 s with `requestAnimationFrame` sampling; p95 frame time ≤ 16.7 ms on desktop project and ≤ 22 ms under 4× throttle (emulation is a proxy, see 9); JS transfer and total transfer under budget (via `page.on('response')` sizes); no long task > 200 ms after load |
| `console.spec.ts` | Zero console errors or warnings during the full journey on every project |

**Outside Playwright:**
- **Chrome DevTools MCP**: `lighthouse_audit` (mobile and desktop) for the scores in 6.1, and a `performance_start_trace` / `performance_stop_trace` scroll trace to inspect frame breakdown and shader compile time.
- **Real device**: one manual pass on a real mid-range Android phone and an iPhone, reading `__tkm.fps` from a hidden dev overlay. Emulation can't prove real-GPU 60 fps.

CI (GitHub Actions): typecheck, lint, Vitest, Playwright (all projects, sharded), Lighthouse CI budgets on the Vercel preview URL.

---

## 9. Acceptance checklist

The site is finished only when **every** box is checked, with evidence (test report, Lighthouse JSON, screenshots, trace) saved in `reports/`.

**Content and story**
- [ ] All 8 sections exist in this order, with the headings and copy in section 2 (or approved replacements). All **[confirm]** values replaced with real values or explicitly approved.
- [ ] Scrolling top→bottom moves the glow continuously from `#5FD6A0` (glow 0) to `#F2555A` (glow 1); `journey.spec.ts` passes in both directions.
- [ ] The tilt section shows Kiro, Bedrock and Copilot in turn, by scroll, by the radio group and by clicking the cube.
- [ ] The reset reminder pulses in the glow section and the waitlist section, and nowhere in reduced motion.
- [ ] The data path lights GitHub Action → relay → phone → Bluetooth in order, synced with the step list.
- [ ] The last chapter's camera framing matches the first.

**3D**
- [ ] No external model files in the build output (`find dist -name "*.glb" -o -name "*.gltf" -o -name "*.obj" -o -name "*.fbx"` returns nothing); all geometry and textures come from code.
- [ ] The camera position is set from scroll alone: the same scroll position gives the same frame after reload, fast jump and reverse scroll (visual diff ≤ 2%).
- [ ] Mobile project reports `quality = 'mobile'` with no bloom and no shadows.

**Motion**
- [ ] Every scroll animation is a GSAP ScrollTrigger (code review: no IntersectionObserver animation, no CSS scroll timelines).
- [ ] Lenis runs on GSAP's ticker; keyboard scrolling, anchors and the scrollbar all work with it.
- [ ] The load moment completes in ≤ 1.6 s after the first WebGL frame and never blocks reading the text.

**Waitlist**
- [ ] All `waitlist.spec.ts` and `api.spec.ts` cases pass.
- [ ] A real submission on the Vercel preview lands in the chosen store, and a duplicate returns "That email is already on the list."
- [ ] The form works with JavaScript disabled (posts to `/api/waitlist`, which redirects to `/#waitlist-thanks`).

**Performance** (Lighthouse via Chrome DevTools MCP on the production build)
- [ ] Mobile Lighthouse Performance ≥ 90, LCP ≤ 2.0 s, CLS ≤ 0.02, TBT ≤ 150 ms.
- [ ] Desktop Lighthouse Performance ≥ 95.
- [ ] Initial JS ≤ 60 KB gz, 3D chunk ≤ 190 KB gz, total first load ≤ 400 KB (mobile).
- [ ] Draw calls and triangles within the 6.1 budget (read from `renderer.info` via `__tkm`).
- [ ] `perf.spec.ts` passes; a scroll trace shows no frame > 33 ms after the first second.
- [ ] Manual check on a real mid-range Android phone: steady 60 fps through the whole journey (dev overlay), no visible stutter in the tilt pin.

**Accessibility**
- [ ] axe: zero serious or critical violations at every chapter, on desktop and mobile.
- [ ] Contrast of every text element ≥ 4.5 : 1 (large text ≥ 3 : 1), measured against rendered pixels at every chapter.
- [ ] The full page can be used by keyboard alone, in the order in 7.2, with a visible focus outline at every stop; the skip link works.
- [ ] VoiceOver (macOS/iOS) and NVDA (Windows) read the page in order and announce form errors and success.
- [ ] `reduced-motion.spec.ts` passes: no smooth scroll, no camera flights, no pulses, no flicker, content identical.
- [ ] Reflow at 320 px and 200% zoom with no horizontal scroll and no lost content.

**Robustness**
- [ ] `no-webgl.spec.ts` passes; WebGL context loss mid-scroll recovers or falls back without errors.
- [ ] Zero console errors or warnings on every Playwright project.
- [ ] Tab hidden → render loop paused (CPU idle); resumes on return.
- [ ] Works on current Chrome, Safari (macOS + iOS), Firefox and Edge.

**Design**
- [ ] Only the two specified typefaces load, self-hosted; no requests to third-party font or analytics hosts.
- [ ] Colours on the page come only from the tokens in 5.4.
- [ ] The waitlist panel is the only raised surface; no card grids, no all-caps labels, no eyebrows, no arrows in button text.
- [ ] Design review of desktop, tablet and mobile screenshots at every chapter signed off.

---

## 10. Open decisions

1. Which store sits behind `WaitlistStore` (Vercel KV/Upstash, Resend audience, or Google Sheet).
2. Real hardware specs, price, ship date and reminder behaviour (all **[confirm]** items).
3. Official provider units and naming to show on the screen (Kiro credits, Bedrock budget, Copilot premium requests), and whether provider logos may be used. v1 uses text names only.
4. Domain name and privacy policy text.

---

## 11. Build notes (2026-11-28): where the implementation differs, and why

These changes were made while building and measuring. Each keeps the intent of the section it touches.

| Section | Spec said | Built | Why |
|---|---|---|---|
| 4.4 Load moment | H1 and body fade in (opacity) at 900–1500 ms | H1 and lead are visible from the first paint; the cube "lights" the headline (Dust to Linen) at 900–1500 ms; only the buttons fade | Hidden text became the LCP element and pushed mobile LCP to 3.5–7 s. Now about 1.4 s (Lighthouse mobile throttling). |
| 4.1 Lenis | Starts at the end of the load moment | Same, and the Lenis module is loaded on demand then | Keeps initial JS under 60 KB gz. |
| 6.3 Fonts | `<link rel=preload>` for both fonts | Fonts registered with the `FontFace` API from the inline head script (same start time); `<noscript>` `@font-face` fallback | WebKit downloaded each preloaded font twice (CORS mode mismatch) and warned in the console. |
| 6.2 Mobile PMREM | 64² | 256² | three.js PMREM has a 256 minimum (checked in the docs via Context7). |
| 3.3 Glow ramp | OKLab interpolation in GLSL | OKLab interpolation in TypeScript, colour passed as a uniform | Same result, computed once per frame instead of per pixel. |
| 3.2 Desk | PBR desk material | Matte Lambert material with the procedural walnut shader (desktop) | A PBR desk showed a grey specular sheen at the low camera angles. |
| 5.4 Glow colour | `--glow-color` on `:root` | Set on the 13 elements that use it, quantised to 100 steps | A `:root` custom property change restyled the whole page every scrolled frame (49 ms frames at 4× CPU). |
| 3.4 Camera | Fixed endpoints per chapter | Fixed endpoints, except chapter 0 and 7, which are framed from the measured free space above the headline | Keeps the cube off the copy at every viewport size, including when the footer scrolls in. |
| 8.3 Browser checks | Playwright MCP | Chrome DevTools MCP for interactive checks, Lighthouse and traces; `@playwright/test` for the suites | No Playwright MCP server was connected in the build session. |

### 11.1 Critique pass (2026-11-29)

An award-jury style review (design, usability, creativity, content) of the built site at 1440 × 900 and 390 × 844, with screenshots in `reports/critique/` (`before-rest`, `before-mid` against `after`, `after-mid`). Findings, most important first, and what changed:

| # | Finding | Fix |
|---|---|---|
| 1 | Camera speed jumped at every section boundary: each section had its own linear scroll map and sections range from 900 to 3,600 px per chapter | One C1 scroll curve with dwell at each composed shot (3.4) |
| 2 | Between chapters the cube slid under copy (glow caption over path stations, trust cube on the specs heading, specs cube on the battery readout) | Knots at copy rest positions; trust shot pulled back and lifted; specs and path shots shifted right; in-between key at 4.5 |
| 3 | Glow changed speed abruptly at each chapter key and at the amber and orange stops; page accents used the exact value while the cube used the damped one, so the button changed colour ahead of the light | C1 glow curve and C1 OKLab ramp; page reads the damped value (1.2, 5.4) |
| 4 | A hard horizontal line crossed every close shot at desk level | The additive halo sprite was depth-tested and cut by the desk plane: halo drawn without depth test; glow pool fades before its square edge; far desk fades into the room |
| 5 | Phone closing shot cropped the cube to a sliver of red ring | Footer on one row on phones, less bottom padding, smaller minimum band for the closing shot (cube shrinks instead of riding off) |
| 6 | Hero headline at 128 px crowded the cube into a thumbnail under the header | `--step-display` max 104 px (5.6) |
| 7 | Step numbers sat on dark masking boxes that showed over the scene | Numbers in their own column, line between numbers and text (5.10) |
| 8 | Battery readout stranded at the far edge from its label, and read 27–33% at rest | Readout sits with its label; fills by the time the sheet rests (4.3) |
| 9 | FAQ read as a wall of eight 24 px bold questions | Questions at `--step-lead` (5.6, 5.10) |
| 10 | Waitlist checkbox labels were bold (inherited the field-label rule) | Labels at 400 (5.10) |

---

## 12. v3: merged build (2026-11-29)

v3 starts from the video-pipeline build (this spec, its tests, accessibility, performance governor and C1 camera curve) and adds the strongest parts of the hand-built site (https://nam925.github.io/tokenometer/).

| Change | Why | Where |
|---|---|---|
| The dark room box is replaced by a night office: a window onto a city skyline with out-of-focus lights, a polished floor, and 15 colleagues' desks, each with a cube glowing at its own level | The single-object room read as empty; a place makes the product feel real and sets up the team chapter | `src/scene/world/office.ts`, `src/scene/textures/office.ts` |
| Hero desk gets real-size props: two monitors (code and a credit dashboard), keyboard, mouse, notebook, brass lamp with a warm spot, mug with steam, dust in the lamp light | Scale cues and warmth; every prop is placed clear of the close shots and the data path | `office.ts` |
| Desk resized to 2.76 × 1.44 m with legs and an apron, far fade removed | It now has a real back edge in front of the window | `src/scene/world/desk.ts` |
| New chapter `sources` (index 4): the cube cycles Claude API, OpenAI, Gemini, Cursor, OpenRouter and a custom gateway; the list in the copy follows the cube | Shows the product is not limited to three services | `content/chapters.ts` (`SOURCES`), `scene/state.ts`, `index.html`, `main.ts` |
| New chapter `team` (index 5): the camera pulls back over the whole office | Shows the team model: one workflow, opaque IDs kept by the admin, QR pairing | same files |
| FAQ: "How do I add another AI service?"; spec table and meta description name any service with a usage API; waitlist adds Claude API and OpenAI | Same reason | `index.html`, `ui/waitlist/validate.ts` |
| Chapter thresholds at c ≥ 3.55 move by +2; glow keys 4 → 0.72, 5 → 0.74 | Two chapters inserted after `path` | `scene/state.ts`, `content/chapters.ts` |
| Asset, font, poster and API paths use the Vite base URL | Deploys under a sub-path (GitHub Pages) | `index.html` (`%BASE_URL%`), `main.ts`, `ui/waitlist/client.ts` |
| Waitlist on a static host (404/405/501) says sign-ups aren't open on this preview, instead of blaming the visitor's connection | Honest error on GitHub Pages | `ui/waitlist/client.ts`, `form.ts` |
| Waitlist panel: coloured glow shadow replaced by a neutral elevation shadow | Impeccable `dark-glow` finding | `styles/sections.css` |
| Camera far plane 12 → 40 m; exponential fog 0.085 | The skyline sits 18 m away | `scene/camera.ts`, `scene/index.ts` |
