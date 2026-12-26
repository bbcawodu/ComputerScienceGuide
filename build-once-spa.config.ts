/**
 * Repository governance and AI-context contract for `ComputerScienceGuide`.
 * This self-contained study-guide and algorithms repository has no browser UI, preview deployment,
 * or npm package release target; deploy, preview-testing, and visual-evidence gates are disabled.
 */
import { defineGovernanceConfig } from '@build-once-spa/governance';

export default defineGovernanceConfig({
  presets: ['docs-only'],
  lint: {
    // Educational algorithm implementations under `algorithms/` are verified by Jest suites, not app lint.
    skipDirs: ['algorithms', 'node_modules'],
    emptyDirs: { enabled: true },
    siblingPaths: { enabled: true },
  },
  rfcScore: {
    rfcRepo: 'bbcawodu/engineering-rfcs',
    rfcRef: 'v2.42',
    baseRef: 'origin/main',
    failUnder: 85,
    warnUnder: 95,
  },
  docBudget: {
    maxWords: 2500,
    includeGlobs: ['README.md', 'CONTRIBUTING.md', 'CODEBASE_TOUR.md', 'docs/**/*.md'],
    excludeGlobs: ['guides/**/*.md'],
  },
  changesetPolicy: {
    requiredTemplateSections: [
      'Linked Issue / Ticket',
      'Overview',
      'Problem, Options & Design-Shift Delta',
      'Verification Checklist',
      'Operational Readiness Checklist',
    ],
    requiredPrBodySections: [
      'Linked Issue / Ticket',
      'Overview',
      'Problem, Options & Design-Shift Delta',
      'Verification Checklist',
      'Operational Readiness Checklist',
    ],
    conventionalTitle: {
      enabled: true,
      requireScope: false,
    },
    diffSizeBudget: {
      warnLines: 300,
      maxLines: 750,
      excludeGlobs: ['package-lock.json', 'AGENTS.md'],
    },
    operationalChecklist: {
      enabled: true,
      mode: 'error',
    },
    // Inapplicable: standalone academic Markdown + Jest repo with no UI app or preview server.
    previewTesting: { enabled: false },
    visualEvidence: { enabled: false },
    publishSafety: { enabled: true },
    ticketPolicy: { required: true },
  },
  // No npm package publish or live web deploy target exists for this study repository.
  delivery: {
    verification: {
      floor: 'agentic',
      preProdFloor: 'agentic',
      postProdFloor: 'agentic',
    },
  },
  aiContext: {
    sourceDir: '.ai',
    coreFile: 'core.md',
    targets: [{ kind: 'agents-md', path: 'AGENTS.md' }],
    budgets: { alwaysLoadedBytes: 8192 },
    rfc: { ref: 'v2.42' },
  },
  repoScaffolds: {
    workflows: {
      mergeGate: {
        enabled: true,
        configPath: 'build-once-spa.config.ts',
        nodeVersionFile: '.nvmrc',
        runInstall: true,
        typecheckCommand: '',
        lintCommand: 'npm run lint',
        testCommand: 'npm test',
        extraCommand: 'npm run context:check && npm run repo:check && npm run doc:budget',
        runQualityCheck: true,
        runPrGate: true,
        requireTicket: true,
        govCli: 'npx --yes @build-once-spa/governance@0.15.0',
      },
      ticketSync: {
        enabled: true,
        govCli: 'npx --yes @build-once-spa/governance@0.15.0',
        includeParentRollup: true,
        includePrDelivery: true,
      },
    },
    prTemplate: {
      enabled: true,
      checklistItems: [
        'Academic isolation verified (no external product or platform references in guides or docs)',
        'All Jest suites pass (`npm test`)',
        'Zero forward references and consistent symbol tables',
        'Mermaid diagrams and relative links verified',
        'No secrets or private career files committed',
      ],
    },
  },
});
