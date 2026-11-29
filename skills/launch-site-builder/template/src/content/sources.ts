// Screen text for the cube, kept out of chapters.ts so it ships in the 3D chunk,
// not the initial bundle. The page copy carries the same text in index.html.
import { COPILOT } from './chapters';

/** Illustrative screen values (SPEC 1.3), not real provider prices. [confirm] */
export const SCREEN = {
  kiro: { name: 'Kiro', value: '84%', unit: 'credits left this month' },
  bedrock: { name: 'Bedrock', value: '$212', unit: 'left of $300 budget' },
  copilot: COPILOT,
  opaqueId: 'tkm_7f3a…c91e',
  battery: { value: '100%', unit: 'about 3 weeks' },
  faq: { name: 'Copilot', value: '9%', unit: 'premium requests left' },
  waitlist: { name: 'Copilot', value: '6%', unit: 'left · resets in 3 days' },
  reset: 'Resets in 3 days',
} as const;

/** Credit sources shown during the sources chapter: the adapter is open, so any API with a usage endpoint works. Illustrative values. */
export const SOURCES: readonly { name: string; value: string; unit: string; fraction: number }[] = [
  { name: 'Claude API', value: '$64', unit: 'left of $100 this month', fraction: 0.64 },
  { name: 'OpenAI', value: '41%', unit: 'of monthly budget left', fraction: 0.41 },
  { name: 'Gemini', value: '2.1M', unit: 'tokens left today', fraction: 0.7 },
  { name: 'Cursor', value: '212', unit: 'of 500 fast requests left', fraction: 0.42 },
  { name: 'OpenRouter', value: '$18', unit: 'credit left', fraction: 0.18 },
  { name: 'Your gateway', value: '27%', unit: 'of team budget left', fraction: 0.27 },
];
