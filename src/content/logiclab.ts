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
      'Checking is an explicit action. Students can construct their work before requesting feedback, while keyboard guides and rule references remain close at hand.',
  },
  {
    title: 'Give new visitors a way in.',
    description:
      'Curated sample problems, completed examples and step-by-step walkthroughs let someone explore the product without already knowing how to write a proof.',
  },
  {
    title: 'Keep the proof in view.',
    description:
      'The editors build directly around the visual proof or tree. Adding a line or expanding a branch changes the representation the student is working with.',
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
      'A pure TypeScript engine checks formulas and proofs independently of React, HTTP and storage. Format-specific adapters handle proof structure while sharing inference rules. Bounded inputs and a deterministic work budget limit checker work.',
  },
  {
    title: 'Preserve what was actually assigned.',
    description:
      'Published problems are immutable versions. Assignments pin those versions, so later authoring changes do not change a student’s problem. Final submissions retain their answers and automatic evidence; instructor adjustments are recorded separately.',
  },
  {
    title: 'Keep grades and answers independent.',
    description:
      'The server controls grade release and answer reveal separately. Student responses omit protected results and reference solutions until the assignment policy permits them. Frontend visibility is a convenience, not the authorization boundary.',
  },
];

export const instructorCapabilities = [
  'Author and publish versioned problems, including conceptual questions.',
  'Combine problem types in assignments with per-problem point allocations.',
  'Review submitted work, adjust points and leave comments.',
  'Release grades and reveal reference answers independently.',
];
