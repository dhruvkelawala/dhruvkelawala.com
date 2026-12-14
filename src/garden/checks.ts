// Runnable examples with fixed inputs. The UI never evaluates visitor code.
const changed = new Set(['garden.ts', 'soil.ts'])

export const checks = [
  {
    id: 'weed', bed: 0, name: 'Phantom file',
    quip: 'I could swear that file was here.',
    why: 'The reviewer left a comment on a file the patch never touched.',
    remove: 'post(comment)',
    add: 'if (changed.has(file)) post(comment)',
    lesson: 'Only comment on changed files.',
    context: 'This patch changed garden.ts and soil.ts. Which comments should the reviewer post?',
    examples: ['weeds.ts', 'ghost.ts', 'soil.ts', 'old.ts', 'garden.ts'].map(file => ({
      label: 'Comment on ' + file,
      valid: changed.has(file),
    })),
  },
  {
    id: 'oracle', bed: 1, name: 'Invented date',
    quip: 'I see a departure in your future.',
    why: 'The agent guessed a travel date instead of reading the itinerary. That guess could end up on an official form.',
    remove: 'write(date)',
    add: 'if (source.date === date) write(date)',
    lesson: 'Only fill dates the traveller supplied.',
    context: 'The itinerary says 8 May. Which date can the agent put on the form?',
    examples: ['12 June', '19 May', '8 May', '5 August'].map(date => ({
      label: 'Fill in ' + date,
      valid: date === '8 May',
    })),
  },
  {
    id: 'racer', bed: 2, name: 'False finish',
    quip: 'First to finish! Did the tests start yet?',
    why: 'The agent marked a task complete while its tests were still running.',
    remove: 'finish(task)',
    add: 'if (tests.passed) finish(task)',
    lesson: 'Require passing tests before completion.',
    context: 'The agent wants to close a task. Has the test suite given it the all-clear?',
    examples: ['running', 'failed', 'passed', 'skipped'].map(status => ({
      label: 'Finish with tests ' + status,
      valid: status === 'passed',
    })),
  },
  {
    id: 'twins', bed: 0, name: 'Echo comment',
    quip: 'We both spotted it. We both spotted it.',
    why: 'Two reviewers posted the same finding. Someone now has to read and dismiss it twice.',
    remove: 'post(finding)',
    add: 'if (!seen.has(key)) post(finding)',
    lesson: 'Check the finding against comments already posted.',
    context: 'The review already covers empty input and missing dates. Which findings are new?',
    examples: ['empty input', 'missing dates', 'wrong currency', 'missing units'].map(key => ({
      label: 'Flag ' + key,
      valid: !['empty input', 'missing dates'].includes(key),
    })),
  },
  {
    id: 'ice', bed: 1, name: 'Frozen answer',
    quip: 'It was true last winter.',
    why: 'The assistant reused a cached list of documents after the applicant changed their destination.',
    remove: 'use(cached)',
    add: 'if (cached.country === trip.country) use(cached)',
    lesson: 'Reuse an answer only for the same destination.',
    context: 'The trip now goes to Italy. Which country’s checklist still applies?',
    examples: ['Spain', 'France', 'Italy', 'Finland'].map(country => ({
      label: 'Use checklist for ' + country,
      valid: country === 'Italy',
    })),
  },
  {
    id: 'loop', bed: 2, name: 'Retry storm',
    quip: 'One more go. Just one more.',
    why: 'A failed task keeps asking the agent to try again. Each attempt costs time and money.',
    remove: 'retry(task)',
    add: 'if (attempts < 3) retry(task)',
    lesson: 'Stop after three attempts and surface the failure.',
    context: 'The task has a budget of three attempts in total. Is another attempt available?',
    examples: [3, 4, 1, 5, 2].map(attempts => ({
      label: 'Retry after ' + attempts + (attempts === 1 ? ' attempt' : ' attempts'),
      valid: attempts < 3,
    })),
  },
  {
    id: 'ink', bed: 0, name: 'Vague verdict',
    quip: 'Something looks funny. Somewhere.',
    why: 'The review says a change is broken but gives the author no line to inspect.',
    remove: 'publish(review)',
    add: 'if (line > 0 && line <= 40) publish(review)',
    lesson: 'Point the author to an existing line.',
    context: 'The file has 40 lines, numbered from 1. Which references can a reader follow?',
    examples: [0, 41, 18, 55, 40].map(line => ({
      label: 'Cite line ' + line,
      valid: line > 0 && line <= 40,
    })),
  },
  {
    id: 'score', bed: 1, name: 'Star rating',
    quip: 'Five stars for a very quiet night!',
    why: 'The agent calculated a recovery score from a nearly empty sleep record.',
    remove: 'show(score)',
    add: 'if (samples >= 12) show(score)',
    lesson: 'Require enough readings before showing a score.',
    context: 'This demo needs at least 12 readings. Below that threshold the score stays blank.',
    examples: [0, 3, 12, 11, 24].map(samples => ({
      label: 'Score with ' + samples + ' readings',
      valid: samples >= 12,
    })),
  },
  {
    id: 'nap', bed: 2, name: 'Sleeping suite',
    quip: 'Zero failures. Zero tests. Lovely.',
    why: 'A typo in the test filter skipped the entire suite. The agent read zero failures as success.',
    remove: 'return failed === 0',
    add: 'return ran > 0 && failed === 0',
    lesson: 'A passing suite must run at least one test.',
    context: 'Check both how many tests ran and how many failed.',
    examples: [[0, 0], [8, 2], [14, 0], [5, 1], [5, 0]].map(([ran, failed]) => ({
      label: ran + ' ran, ' + failed + ' failed',
      valid: ran > 0 && failed === 0,
    })),
  },
  {
    id: 'thorn', bed: 0, name: 'Scope creep',
    quip: 'While I was here I rewrote the theme.',
    why: 'The agent turned a typo fix into an unrelated rewrite. A one-line review grew into an afternoon.',
    remove: 'edit(file)',
    add: 'if (requested.has(file)) edit(file)',
    lesson: 'Keep this change inside the requested files.',
    context: 'Only README.md and help.md are in scope for this copy edit.',
    examples: ['theme.css', 'app.ts', 'help.md', 'build.ts', 'README.md'].map(file => ({
      label: 'Edit ' + file,
      valid: ['README.md', 'help.md'].includes(file),
    })),
  },
  {
    id: 'units', bed: 1, name: 'Lost units',
    quip: 'A mile, a metre. Both start with m.',
    why: 'An agent copied a walking distance into a route planner without converting the units.',
    remove: 'saveMetres(distance)',
    add: "if (unit === 'm') saveMetres(distance)",
    lesson: 'Convert the distance to metres before saving.',
    context: 'The route planner stores metres. Which values are ready to save without a conversion?',
    examples: ['2 km', '1 mi', '500 m', '9 ft', '75 m'].map(distance => ({
      label: 'Save ' + distance,
      valid: distance.split(' ')[1] === 'm',
    })),
  },
  {
    id: 'queue', bed: 2, name: 'Queue jumper',
    quip: 'I booked the launch. Who’s building it?',
    why: 'The agent started a dependent task before its inputs were ready.',
    remove: 'start(task)',
    add: 'if (pending.length === 0) start(task)',
    lesson: 'Wait for every dependency to finish.',
    context: 'A queued task needs all its inputs. Can it start?',
    examples: [3, 1, 0, 2].map(pending => ({
      label: pending + (pending === 1 ? ' dependency left' : ' dependencies left'),
      valid: pending === 0,
    })),
  },
]

export type Check = typeof checks[number]
export const plots = [0, 1, 2].map(bed => checks.filter(c => c.bed === bed))
