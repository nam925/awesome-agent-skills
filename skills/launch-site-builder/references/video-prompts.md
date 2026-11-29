# The video's prompts (reference)

From https://youtu.be/sZh5x_zVrbI and its article, adapted with the product name. This skill's phases replace them; keep for comparison or to replay the original pipeline. Product-specific text appears as written for Tokenometer.

## setup

```text
Add the CreateWithAI Hub MCP server (https://createwithaihub.com/mcp) so you can search AI tools, MCP servers and skills for me. Setup instructions: https://createwithaihub.com/connect
```

## toolkit

```text
I want to build an award-winning, scroll-driven 3D animated launch website for Tokenometer, a small glowing cube that sits on a desk and shows how many AI credits you have left. As visitors scroll, the camera travels around the cube: from a dark desk where the cube wakes up, through tilts that show Kiro, AWS Bedrock and GitHub Copilot credits on its screen, the glow shifting from green to red, a "resets in 3 days" reminder pulse, the data path from a GitHub Action to a relay, a phone app and Bluetooth, and ends at a join-the-waitlist section.

Before writing any code, use the createwithaihub MCP:

1. Call plan_project with this project description and get the recommended resources for every step: where to build it, 3D and animation, design, testing, documentation and deployment.

2. For each step, pick the single best option for a premium, high-performance 3D website. Prefer free and open-source tools. Explain each pick in one line.

3. Use get_setup to get the official setup instructions for every MCP server and skill you picked.

4. Set up everything you can yourself in this project. For anything I must run myself (for example plugin slash commands), give me the exact commands in one list.

5. Confirm that each MCP server is connected and each skill is available.

Do not write any website code yet. Stop when the toolkit is ready and summarize it in a short table.
```

## restart

```text
check the skills
```

## spec

```text
Using the toolkit we just set up, write a complete SPEC.md for the Tokenometer launch website. Do not write any code yet.

Use the frontend-design skill to generate the design system first, and include it in the spec.

The spec must include:

1. Concept and story: the scroll journey around the cube, section by section, with the cube's glow moving from calm green at the top of the page to urgent red near the bottom.

2. Sections: hero with the cube waking on a dark desk, tilt to switch credits (Kiro, Bedrock, Copilot), the glow and reset reminders, how it works (GitHub Action to relay to app to Bluetooth), security and privacy (opaque IDs, no keys on the device), specs and battery, FAQ, and a waitlist with a working form and validation.

3. 3D scene: built with Three.js using code-generated geometry and shaders for the cube, its screen, the glow and the desk (no external model files), with the camera path tied to scroll.

4. Motion: GSAP with ScrollTrigger for every scroll animation, Lenis for smooth scrolling, and the timing and easing for each section.

5. Design system: color palette, font pairing, type scale, spacing, buttons and cards.

6. Performance budget: 60 frames per second on a mid-range phone, a lightweight mobile version of the 3D scene, and a fast first load.

7. Accessibility: readable contrast, keyboard navigation, and a calm version for visitors who turn on reduced motion.

8. Tech: Vite with TypeScript, the file structure, and how every section will be tested with Playwright.

9. Acceptance checklist: the exact checks the site must pass before it counts as finished.
```

## build

```text
Build the Tokenometer launch website exactly as described in SPEC.md.

Requirements:

1. Follow the spec section by section. Do not skip any section or replace it with a placeholder.

2. Use Context7 to check the latest documentation for Three.js, GSAP, ScrollTrigger and Lenis before using them.

3. Keep the 3D scene running smoothly: reuse geometry and materials, limit draw calls, and load a lighter scene on phones.

4. Make the waitlist form fully working on the page, with validation and a clear success message.

5. Make every section responsive from 375 pixels wide up to large desktop screens.

Work autonomously. When you finish, run the site locally, open it with the Playwright MCP, scroll from top to bottom at desktop and phone sizes, and fix anything broken. Check every item on the acceptance checklist in SPEC.md before declaring completion. Do not stop after creating a mockup or partial prototype.
```

## polish

```text
Use the Impeccable skill to critique the Tokenometer launch website like an award jury that judges design, usability, creativity and content.

1. Open the site with the Playwright MCP and take screenshots of every section at desktop and phone sizes.

2. List every design weakness you find, from most to least important: typography, spacing, color, contrast, hierarchy, motion timing, and anything that looks generic or template-like.

3. Fix all of them, staying inside the design system in SPEC.md, and update the spec if the design system changes.

4. Make the transitions between sections feel like one continuous camera move, with no hard jumps, and make the glow change smoothly from green to red as the visitor scrolls.

Take new screenshots after your changes and show me a before and after for each section. Work autonomously and do not stop until every issue on your list is fixed.
```
