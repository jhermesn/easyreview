// Finds the tables a reader would see broken, with the parser that renders the site. Used by scripts/lint-content.mjs
// and scripts/translations.mjs.
import { markdownToMdast, type MdastNode } from 'satteri';

// Markdown shows a table as plain text when its separator and header have different column counts, or when no blank
// line separates it from a list. In a row, it drops the extra cells and leaves the missing ones empty.
export function tableProblems(markdown: string): string[] {
  const lines = markdown.split('\n');
  const problems: string[] = [];
  const visit = (node: MdastNode) => {
    if (node.type === 'paragraph') {
      const { start, end } = node.position!;
      const row = lines.slice(start.line - 1, end.line).find((line) => line.trimStart().startsWith('|'));
      if (row) problems.push(`table shows as text (check the separator's columns and the blank line before it): ${row.trim()}`);
    } else if (node.type === 'table') {
      const columns = node.children[0].children.length;
      for (const row of node.children) {
        const cells = row.children.length;
        if (cells !== columns) problems.push(`table row has ${cells} cells for ${columns} columns: ${lines[row.position!.start.line - 1].trim()}`);
      }
    } else if ('children' in node) node.children.forEach((child) => visit(child as MdastNode));
  };
  visit(markdownToMdast(markdown));
  return problems;
}
