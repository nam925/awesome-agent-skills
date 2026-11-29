import { clsx } from "clsx";
import React from "react";

import { CheckIcon, CopyIcon } from "@primer/octicons-react";

import styles from "./styles/styles.module.css";
import home from "./styles/aas.module.css";
import { PageShell } from "./PageShell";
import { pageHref } from "./pageHref";
import type { SearchItem } from "./searchIndex";
import { contributorsTotal as siteContributorsTotal } from "../../lib/site-data";

const REPO_URL = "https://github.com/nam925/awesome-agent-skills";
const FLAGSHIP = "launch-site-builder";
const INSTALL = `gh skills install nam925/awesome-agent-skills ${FLAGSHIP}`;
const EXAMPLE_URL = "https://nam925.github.io/tokenometer/v3/";

/** Live counts injected at build time. */
export type HomePageCounts = {
  agents: number;
  instructions: number;
  skills: number;
  plugins: number;
  extensions: number;
  learningHub: number;
};

export type HomePageProps = {
  counts: HomePageCounts;
  searchIndex?: SearchItem[];
  contributorsTotal?: number;
};

/**
 * The scroll story. Each beat is one phase of the flagship skill; the terminal
 * ticks the matching row as the beat reaches the middle of the screen, and the
 * last beat is the call to action. Results are from the Tokenometer v3 run.
 */
const STEPS = [
  {
    cmd: "listen",
    result: "brief from your own words",
    title: "It listens before it asks.",
    body: "One open question first: what the product is, who it's for, what the page must make them do. Everything you say goes into the brief.",
  },
  {
    cmd: "interview",
    result: "gaps only, no guesses",
    title: "Questions only for the gaps.",
    body: "At most four at a time, recommended option first, usually two to four rounds. Anything still unknown is marked [confirm], never invented.",
  },
  {
    cmd: "scaffold",
    result: "offline, from local cache",
    title: "A tested starter, installed offline.",
    body: "Three.js, GSAP, Lenis and Vite from a local npm cache you build once. The 26 skills it leans on ship inside the folder, so nothing upstream can change under you.",
  },
  {
    cmd: "spec",
    result: "chapter ledger + budgets",
    title: "Spec before code.",
    body: "One row per chapter: copy, camera, hero state, signal. Performance and accessibility budgets are set here, before anything is built.",
  },
  {
    cmd: "build",
    result: "one persistent 3D world",
    title: "One world, not a slideshow.",
    body: "The camera travels through a single scene. Chapters are data, and posters cover browsers without WebGL.",
  },
  {
    cmd: "review",
    result: "shot at 1440 and 390 wide",
    title: "It looks at every shot.",
    body: "Each chapter is screenshotted at desktop and phone size, and framing, contrast and dead space are fixed before any polish.",
  },
  {
    cmd: "polish",
    result: "Impeccable: 0 findings",
    title: "Judged like an awards jury.",
    body: "An Impeccable critique on design, usability, creativity and copy, then its detector against the live page until nothing is left.",
  },
  {
    cmd: "gates",
    result: "10/10 smoke · 59.9 KB JS",
    title: "Gates, with numbers.",
    body: "Types, unit tests, bundle budgets (initial JS under 60 KB gzipped), an AI-slop copy scan and Playwright, run on one worker so the perf tests mean something.",
  },
  {
    cmd: "deploy",
    result: "waits for your go-ahead",
    title: "Nothing ships without you.",
    body: "It asks before any push, then builds for local preview, GitHub Pages or Vercel and reports what passed, what failed and what it couldn't test.",
  },
] as const;

const CATEGORY_ORDER = [
  "Skills",
  "Agents",
  "Instructions",
  "Plugins",
  "Extensions",
] as const;

function CopyCommand({ command, label }: { command: string; label: string }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the command is still selectable */
    }
  };
  return (
    <div className={home.cmd}>
      <code>
        <span aria-hidden="true" className={home.cmdPrompt}>
          ${" "}
        </span>
        {command}
      </code>
      <button
        type="button"
        className={home.cmdCopy}
        onClick={copy}
        aria-label={copied ? "Copied" : label}
      >
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      </button>
      <span className="aas-visually-hidden" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}

function termLabel(active: number) {
  if (active < 0 || active >= STEPS.length) {
    return `${FLAGSHIP} run: eight phases done, deploy waiting for your go-ahead`;
  }
  return `${FLAGSHIP} run: phase ${active + 1} of 9, ${STEPS[active].cmd}`;
}

/** active: beat in view. -1 (first paint, no JS) and STEPS.length (the CTA)
 *  both show the finished run with deploy waiting. */
function Terminal({ active }: { active: number }) {
  const finished = active < 0 || active >= STEPS.length;
  const last = STEPS.length - 1;
  return (
    <div className={home.term} role="img" aria-label={termLabel(active)}>
      <div className={home.termBar} aria-hidden="true">
        <i />
        <i />
        <i />
        <span>claude · {FLAGSHIP}</span>
      </div>
      <div className={home.termLine} aria-hidden="true">
        <span className={home.termPrompt}>›</span> /{FLAGSHIP}
      </div>
      {STEPS.map((step, i) => {
        const state = finished
          ? i < last
            ? "done"
            : "now"
          : i < active
            ? "done"
            : i === active
              ? "now"
              : "todo";
        return (
          <div
            key={step.cmd}
            className={clsx(home.termRow, home[`row_${state}`])}
            aria-hidden="true"
          >
            <span className={home.termMark}>
              {state === "done" ? "✓" : state === "now" ? "●" : "○"}
            </span>
            <span className={home.termNum}>{String(i + 1).padStart(2, "0")}</span>
            <span className={home.termCmd}>{step.cmd}</span>
            <span className={home.termResult}>
              {state === "todo" ? "" : step.result}
            </span>
          </div>
        );
      })}
      <div className={home.termLine} aria-hidden="true">
        <span className={home.termPrompt}>›</span>{" "}
        {active >= STEPS.length ? <span className={home.termReady}>your turn</span> : null}
        <span className={home.caret} />
      </div>
    </div>
  );
}

export function HomePage({
  counts,
  searchIndex = [],
  contributorsTotal = siteContributorsTotal,
}: HomePageProps) {
  const [active, setActive] = React.useState(-1);
  const beatRefs = React.useRef<(HTMLElement | null)[]>([]);

  React.useEffect(() => {
    const beats = beatRefs.current.filter(Boolean) as HTMLElement[];
    if (!("IntersectionObserver" in window) || beats.length === 0) return;
    setActive(0);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.beat));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    beats.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  const rank = (c: string) =>
    (CATEGORY_ORDER as readonly string[]).indexOf(c);
  const items = searchIndex
    .filter((item) => rank(item.category) >= 0)
    .sort(
      (a, b) =>
        rank(a.category) - rank(b.category) || a.title.localeCompare(b.title),
    );
  const shown = items.slice(0, 8);

  const shelves = [
    { name: "skills", page: "skills", count: counts.skills },
    { name: "agents", page: "agents", count: counts.agents },
    { name: "instructions", page: "instructions", count: counts.instructions },
    { name: "plugins", page: "plugins", count: counts.plugins },
    { name: "extensions", page: "extensions", count: counts.extensions },
  ];

  const skillHref = pageHref(`skill/${FLAGSHIP}/`);

  return (
    <PageShell
      styles={styles}
      searchIndex={searchIndex}
      contributorsTotal={contributorsTotal}
      searchAriaLabel="Search the collection"
    >
      <div className={home.story}>
        <div className={home.storyText}>
          <section className={home.hero} aria-labelledby="hero-title">
            <h1 id="hero-title" className={home.heroTitle}>
              Skills that <em>finish</em> the job.
            </h1>
            <p className={home.lede}>
              Agent skills for Claude Code and GitHub Copilot by Namah Anand.
              Each one ran a real project end to end before it landed here.
            </p>
            <CopyCommand command={INSTALL} label="Copy install command" />
            <div className={home.actions}>
              <a className={home.btnPrimary} href={pageHref("skills")}>
                Browse skills
              </a>
              <a className={home.btnGhost} href={REPO_URL}>
                View on GitHub
              </a>
            </div>
            <p className={home.scrollHint} aria-hidden="true">
              Scroll to watch one run ↓
            </p>
          </section>

          <ol className={home.beats} aria-label={`What ${FLAGSHIP} does, phase by phase`}>
            {STEPS.map((step, i) => (
              <li
                key={step.cmd}
                className={clsx(home.beat, active === i && home.beatActive)}
                data-beat={i}
                ref={(el) => {
                  beatRefs.current[i] = el;
                }}
              >
                <p className={home.beatNum}>
                  {String(i + 1).padStart(2, "0")} / {step.cmd}
                </p>
                <h2 className={home.beatTitle}>{step.title}</h2>
                <p className={home.beatBody}>{step.body}</p>
                <p className={home.beatResult}>
                  <span aria-hidden="true">✓ </span>
                  {step.result}
                </p>
              </li>
            ))}
          </ol>

          <section
            className={clsx(home.beat, home.cta, active >= STEPS.length && home.beatActive)}
            data-beat={STEPS.length}
            ref={(el) => {
              beatRefs.current[STEPS.length] = el;
            }}
            aria-labelledby="cta-title"
          >
            <h2 id="cta-title" className={home.ctaTitle}>
              Run it on <em>your</em> product.
            </h2>
            <p className={home.beatBody}>
              One install, then ask Claude Code for a launch site. The run
              above built <a href={EXAMPLE_URL}>Tokenometer v3</a>.
            </p>
            <CopyCommand command={INSTALL} label="Copy install command" />
            <div className={home.actions}>
              <a className={home.btnPrimary} href={skillHref}>
                Read the skill
              </a>
              <a className={home.btnGhost} href={EXAMPLE_URL}>
                See the example site
              </a>
            </div>
          </section>
        </div>

        <div className={home.storyTerm}>
          <Terminal active={active} />
        </div>
      </div>

      <section className={home.shelf} aria-labelledby="shelf-title">
        <div className={home.shelfHead}>
          <h2 id="shelf-title" className={home.sectionTitle}>
            Everything here, <em>tested</em>.
          </h2>
          <ul className={home.counts}>
            {shelves.filter((s) => s.count > 0).map((s) => (
              <li key={s.page}>
                <a href={pageHref(s.page)}>
                  <b>{s.count}</b> {s.count === 1 ? s.name.replace(/s$/, "") : s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ol className={home.rows}>
          {shown.map((item, i) => (
            <li key={item.href}>
              <a className={home.row} href={item.href}>
                <span className={home.rowNum}>{String(i + 1).padStart(2, "0")}</span>
                <span className={home.rowType}>{item.category.replace(/s$/, "")}</span>
                <span className={home.rowName}>{item.title}</span>
                <span className={home.rowDesc}>{item.description}</span>
                <span className={home.rowArrow} aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
        {items.length > shown.length ? (
          <a className={home.more} href={pageHref("skills")}>
            All {items.length} items →
          </a>
        ) : null}
      </section>

      <section className={home.band} aria-labelledby="band-title">
        <div className={home.bandInner}>
          <h2 id="band-title" className={home.bandTitle}>
            Proven on a real job, or it <em>doesn't</em> ship.
          </h2>
          <ul className={home.rules}>
            <li>
              <b>01</b>Built for a real project first, then turned into a skill.
            </li>
            <li>
              <b>02</b>The skills and references it leans on are copied inside its folder.
            </li>
            <li>
              <b>03</b>Tested end to end before it is published here.
            </li>
          </ul>
          <div className={home.actions}>
            <a className={home.btnPrimary} href={pageHref("skills")}>
              Browse skills
            </a>
            <a className={home.btnGhostDark} href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>
              Add your own
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
