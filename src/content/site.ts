// Single source of content. Facts come only from ../career-ops/PROJECTS.md
// (August 2026 source audit). Honesty rules live there too: Forayy is
// "API live, mobile in testing"; loopwatch is a personal alpha; private
// repos (fluper-mario, forayy) get no links; Visaroy links to the live app.

export interface DiffLine {
  kind: 'add' | 'del'
  text: string
}

export interface Release {
  ver: string
  date: string
  title: string
  body: string
  diffs: DiffLine[]
  links?: { label: string; href: string }[]
}

export const rail = {
  name: 'Dhruv Kelawala',
  role: 'product engineer',
  focus: 'AI agents & LLM infra',
  location: 'London, UK',
  email: 'dhruvrk2000@gmail.com',
  links: [
    { label: 'github', href: 'https://github.com/dhruvkelawala' },
    { label: 'x.com', href: 'https://x.com/dhruv_kelawala' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/dhruvrk2000/' },
    { label: 'visaroy.app', href: 'https://visaroy.app' },
  ],
  current: 'current: v2.2.0',
}

export const thesis =
  'I build reliable systems around **unreliable LLMs**. Orchestrators, eval harnesses, and the safety plumbing that makes LLM output trustworthy enough to ship.'

export const releases: Release[] = [
  {
    ver: 'v2.2.0',
    date: '2026',
    title: 'Agent infrastructure',
    body: 'The plumbing AI products run on. Three production systems, built and shipped in one year.',
    diffs: [
      { kind: 'add', text: '+ task-dispatch: 9-state FSM orchestrator, DAG deps, multi-agent QA' },
      { kind: 'add', text: '+ sumocode: retained terminal renderer, persistent agent memory' },
      { kind: 'add', text: '+ loopwatch: observability layer for AI coding agents (alpha)' },
    ],
    links: [
      { label: 'task-dispatch', href: 'https://github.com/dhruvkelawala/task-dispatch' },
      { label: 'sumocode', href: 'https://github.com/dhruvkelawala/sumocode' },
      { label: 'loopwatch', href: 'https://github.com/dhruvkelawala/loopwatch' },
    ],
  },
  {
    ver: 'v2.1.0',
    date: '2026',
    title: 'Forayy: generation with taste enforced',
    body: 'Consumer AI app: location-aware adventure missions, every one generated live, no static fallback. Standard missions use one structured call; the premium path fans out to three ideators, a five-criterion critic, and a safety hard floor. API live; the mobile client is still in testing.',
    diffs: [
      { kind: 'add', text: '+ premium path: 3 ideators, 5-criterion critic, safety hard floor' },
      { kind: 'add', text: '+ blind eval: gemini 3.5 flash lite over 3.1 (6\u20133, one tie)' },
      { kind: 'add', text: '+ 161 human-rated missions in the evaluation corpus' },
    ],
  },
  {
    ver: 'v2.0.0',
    date: '2026',
    title: 'Production AI, in production',
    body: '[Visaroy](https://visaroy.app) went **live**: an AI visa prep assistant with a three-stage pipeline where a grounding validator is the anti-hallucination gate. 21-country PDF form engine, zero-data-retention routing. Alongside it, FluperMario rebuilt Argent\u2019s ops agent with safety as architecture: V8-isolate Code Mode lets the LLM write and run TypeScript against typed read functions only. No shell. No filesystem.',
    diffs: [
      { kind: 'add', text: '+ grounding validator: evals 90/90 zero-fabrication vs 4/20 control' },
      { kind: 'add', text: '+ v8-isolate code mode, 32 ADRs, deployed to EC2' },
      { kind: 'del', text: '\u2212 langgraph (replaced by vercel ai sdk after evaluating 5)' },
    ],
  },
  {
    ver: 'v1.0.0',
    date: '2022\u20132025',
    title: 'Argent, where the stakes were real',
    body: 'Core contributor to **ArgentX**, 2M+ downloads and ~70% Starknet market share. Built high-stakes transaction UIs where a wrong signature costs real money, and **web3-starknet-react**, the SDK the ecosystem builds on. That discipline now makes LLM output trustworthy.',
    diffs: [
      { kind: 'add', text: '+ argentx: 2M+ downloads, ~70% market share' },
      { kind: 'add', text: '+ web3-starknet-react: 40 stars, used by thousands' },
    ],
  },
]

export const contact = {
  prompt: 'mail -s "interesting problem"',
  line: 'Open to conversations about AI agents, production LLM systems, and things that shouldn\u2019t work but do.',
}

export const footer =
  '\u00A9 2026 Dhruv Kelawala \u00B7 human, mit licensed \u00B7 9 tattoos, 1 needy cat'
