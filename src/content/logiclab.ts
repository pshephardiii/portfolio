export interface ProductScreenshot {
  id: string;
  label: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const logicLabScreenshots: ProductScreenshot[] = [
  {
    id: 'truth-tables',
    label: 'Truth tables',
    title: 'See each part of a formula.',
    description:
      'Students fill intermediate expressions as well as the final answer. The sample solution appears beside their entries, preserving the work they have already done.',
    src: '/images/logiclab/truth-tables.png',
    alt: 'LogicLab truth table for (P and Q) implies P, showing intermediate columns and green and rose sample solution values beside empty answer controls.',
    width: 1104,
    height: 599,
  },
  {
    id: 'fitch-proof',
    label: 'Proofs',
    title: 'Follow the reasoning, line by line.',
    description:
      'Fitch proofs show assumptions, subproof boundaries and the justification for each inference. Dependency proofs offer another representation, backed by the same shared inference rules.',
    src: '/images/logiclab/fitch-proof.png',
    alt: 'Completed five-line Fitch proof deriving P implies (P and Q) from P implies Q, with a visibly nested assumption and cited inference rules.',
    width: 1104,
    height: 533,
  },
  {
    id: 'truth-tree',
    label: 'Truth trees',
    title: 'Build the argument into a tree.',
    description:
      'Semantic tableaux start with the premises and negated conclusion. Students expand formulas, close contradictory paths and identify the argument as valid or invalid.',
    src: '/images/logiclab/truth-tree.png',
    alt: 'Completed semantic tableau for P implies Q and P, with negated conclusion not Q; the tree splits into two contradictory closed paths, establishing validity.',
    width: 1104,
    height: 770,
  },
];

export const learningDecisions = [
  {
    title: 'Let students do the reasoning.',
    description:
      'Students decide when to check their work. I kept keyboard guides and rule references nearby so they can look something up without leaving the exercise.',
  },
  {
    title: 'Give new visitors a way in.',
    description:
      'Not everyone visiting will know how to write a proof. I added sample problems, completed examples and step-by-step walkthroughs so they have somewhere to start.',
  },
  {
    title: 'Keep the proof in view.',
    description:
      'I built the editors around the proof or tree itself. Adding a line or expanding a branch updates that representation, so students can follow their work as it grows.',
  },
];

export const architectureParts = [
  {
    title: 'React frontend',
    detail: 'Visual editors, practice sessions and role-specific workflows.',
    technology: 'React · TypeScript',
  },
  {
    title: 'HTTP API',
    detail: 'Authorization, assignment policies and application workflows.',
    technology: 'Fastify · Node.js',
  },
  {
    title: 'Shared foundations',
    detail:
      'Formula parsing, deterministic checking and runtime data contracts.',
    technology: 'Logic engine · Zod',
  },
  {
    title: 'Persistence',
    detail: 'Published versions, saved attempts and retained grading evidence.',
    technology: 'PostgreSQL · MikroORM',
  },
];

export const engineeringDecisions = [
  {
    title: 'Separate reasoning from the interface.',
    description:
      'The TypeScript engine checks formulas and proofs without depending on React, HTTP or storage. Each proof format handles its own structure while sharing inference rules. Input limits and a deterministic work budget bound how much work the checker can do.',
  },
  {
    title: 'Preserve what was actually assigned.',
    description:
      'Editing a problem shouldn’t change work a student was already assigned. I use immutable published versions and pin assignments to them. Final submissions retain the student’s answers and automatic results, with instructor adjustments recorded separately.',
  },
  {
    title: 'Keep grades and answers independent.',
    description:
      'An instructor may want to release grades before revealing the answers. I made those separate policies and enforce them in the API, so hiding a result in the interface isn’t the only thing protecting it.',
  },
];

export const instructorCapabilities = [
  'Author and publish versioned problems, including conceptual questions.',
  'Combine problem types in assignments with per-problem point allocations.',
  'Review submitted work, adjust points and leave comments.',
  'Release grades and reveal reference answers independently.',
];
