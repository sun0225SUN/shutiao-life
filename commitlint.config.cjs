const commitTypes = {
  feat: ':sparkles:',
  fix: ':bug:',
  docs: ':memo:',
  style: ':lipstick:',
  refactor: ':recycle:',
  perf: ':zap:',
  test: ':white_check_mark:',
  build: ':package:',
  ci: ':ferris_wheel:',
  chore: ':hammer:',
  revert: ':rewind:',
}

module.exports = {
  extends: ['@commitlint/config-conventional'],
  parserPreset: {
    parserOpts: {
      headerPattern: /^:[a-z0-9_+-]+: (\w+)(?:\(([^)]+)\))?!?: (.+)$/,
      breakingHeaderPattern: /^:[a-z0-9_+-]+: (\w+)(?:\(([^)]+)\))?!: (.+)$/,
      headerCorrespondence: ['type', 'scope', 'subject'],
    },
  },
  plugins: [
    {
      rules: {
        'header-emoji': ({ header, type }) => [
          Boolean(
            Object.hasOwn(commitTypes, type) &&
              header?.startsWith(`${commitTypes[type]} `),
          ),
          'Use the emoji assigned to the commit type in AGENTS.md',
        ],
        'body-bullets': ({ body }) => [
          !body || body.split('\n').every((line) => /^- \S/.test(line)),
          'Start every body line with a hyphen and a space',
        ],
      },
    },
  ],
  rules: {
    'type-enum': [2, 'always', Object.keys(commitTypes)],
    'header-emoji': [2, 'always'],
    'header-max-length': [2, 'always', 50],
    'body-empty': [2, 'never'],
    'body-leading-blank': [2, 'always'],
    'body-max-line-length': [2, 'always', 100],
    'body-bullets': [2, 'always'],
  },
  prompt: {
    types: Object.entries(commitTypes).map(([value, emoji]) => ({
      value,
      name: value,
      emoji,
    })),
    useEmoji: true,
    emojiAlign: 'left',
    upperCaseSubject: false,
    markBreakingChangeMode: true,
    messages: {
      body: 'Enter the required body as bullets. Begin each with "- " and separate bullets with "|".',
    },
  },
}
