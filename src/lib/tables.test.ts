import { describe, expect, it } from 'vitest';
import { tableProblems } from './tables';

describe('tableProblems', () => {
  it('accepts a table whose rows match its header, with an escaped pipe in a cell', () => {
    expect(tableProblems('| Option | Use |\n|---|---|\n| `a\\|b` | x |\n')).toEqual([]);
  });

  it.each([
    ['its separator is wider than its header', '| Option | Use |\n|---|---|---|\n| On-Demand | x |\n'],
    ['its separator is narrower than its header', '| Option | Use |\n|---|\n| On-Demand | x |\n'],
    ['it touches a list', '- Remember this.\n| Option | Use |\n|---|---|\n| On-Demand | x |\n'],
  ])('reports a table that shows as text because %s', (_, markdown) => {
    expect(tableProblems(markdown)).toEqual([expect.stringMatching(/table shows as text.*\| Option \| Use \|$/)]);
  });

  it('reports a row with a missing or an extra cell', () => {
    expect(tableProblems('| A | B |\n|---|---|\n| only |\n| x | y | z |\n')).toEqual([
      'table row has 1 cells for 2 columns: | only |',
      'table row has 3 cells for 2 columns: | x | y | z |',
    ]);
  });

  it('ignores pipes in code blocks and in prose', () => {
    expect(tableProblems('```\n| A | B |\n|---|\n```\n\nUse `a` | b or a | b.\n')).toEqual([]);
  });
});
