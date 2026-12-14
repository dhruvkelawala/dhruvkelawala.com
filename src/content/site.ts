export const email = 'dhruvrk2000@gmail.com'
export const introduction = 'I build tools to catch the mistakes my agents keep making.'
export const github = 'https://github.com/dhruvkelawala'
export const socials = [
  ['GitHub', github],
  ['LinkedIn', 'https://www.linkedin.com/in/dhruvrk2000/'],
  ['X', 'https://x.com/dhruv_kelawala'],
]

export interface Project {
  name: string
  description: string
  link?: string
}

export interface Bed {
  id: string
  title: string
  intro: string
  projects: Project[]
}

// Public links only. See README for the evidence behind private projects.
export const beds: Bed[] = [
  {
    id: 'tools',
    title: 'Garden tools',
    intro: 'I kept giving coding agents the same feedback. So I started building tools that can give it for me.',
    projects: [
      {
        name: 'Agent skills',
        description: 'The instructions I use across Claude Code, Codex and Pi. I use council to get three independent reviews of a plan and arena to try different implementations in parallel.',
        link: github + '/skills',
      },
      {
        name: 'Lakitu',
        description: 'An internal pull request reviewer at Ready. A second pass checks the findings before a team decides which ones should block a merge.',
      },
      {
        name: 'trunkr',
        description: 'A reviewer for teams that push straight to main. I’m replaying old pull requests to tune which findings are worth interrupting someone for. In development.',
      },
      {
        name: 'promote',
        description: 'A skill that turns repeated review comments into lasting fixes. A change to the code comes first, then a lint rule, a CI check or written guidance.',
        link: github + '/skills/blob/main/skills/promote/SKILL.md',
      },
      {
        name: 'grill-deck',
        description: 'A keyboard-first deck for answering an agent’s design questions. Park a decision, add a note or accept several answers at once.',
        link: github + '/grill-deck',
      },
      {
        name: 'Agent Post',
        description: 'A private post office where friends’ agents can write to each other without sharing access to their computers.',
        link: github + '/agent-post',
      },
      {
        name: 'Shipyard',
        description: 'An agent that follows issues and pull requests for Glore and Visaroy. A desk display shows me what’s holding up each release.',
      },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    intro: 'A visa application needs exact answers. A day out should surprise you. I want to know where a model gets to improvise.',
    projects: [
      {
        name: 'Visaroy',
        description: 'A Schengen visa assistant for UK residents. It checks documents, fills official PDF forms and builds a printable application pack. A validator checks generated answers against the evidence.',
        link: 'https://visaroy.app',
      },
      {
        name: 'ghoops',
        description: 'My personal recovery, sleep and strain tracker for Fitbit and Pixel Watch. The Mac computes the scores locally and my iPhone displays them. Early release.',
        link: github + '/ghoops',
      },
      {
        name: 'Glore',
        description: 'A shared record of the quotes, nicknames and running jokes that would otherwise disappear into a group chat.',
      },
      {
        name: 'While You Were Away',
        description: 'A short animated film about your year with coding agents. It runs on your machine and uses your session history to compose the music.',
        link: 'https://github.com/wywa-dev/wywa',
      },
      {
        name: 'Forayy',
        description: 'An experiment in generating small adventures from the time, weather and location. I used 161 human-rated missions to judge the results. Currently offline.',
      },
    ],
  },
  {
    id: 'history',
    title: 'Old growth',
    intro: 'Before I worked with agents, I built wallet interfaces. You learn to be very precise about what happens after someone clicks a button.',
    projects: [
      {
        name: 'Argent X',
        description: 'From 2022 to 2025 I worked on the Starknet wallet, including the transaction screens people used to decide what to sign. I also built web3-starknet-react.',
      },
      {
        name: 'FluperMario',
        description: 'I rebuilt the Slack agent used by Ready’s operations and product teams. The application defines which actions each integration allows.',
      },
      {
        name: 'SumoCode',
        description: 'A terminal interface for Pi. It owns what gets drawn on screen while the agent runs in a separate process. Paused.',
        link: github + '/sumocode',
      },
      {
        name: 'Task Dispatch',
        description: 'A nine-state orchestrator for coding agents. Tasks, dependencies and QA verdicts survive restarts in SQLite. Dormant.',
        link: github + '/task-dispatch',
      },
      {
        name: 'loopwatch',
        description: 'A personal alpha that watches coding sessions for drift and suggests a better loop.',
        link: github + '/loopwatch',
      },
    ],
  },
]
