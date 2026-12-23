/**
 * Session parser: turns a session file into replay steps.
 *
 * Format (one entry per line):
 *   $ cmd      a command the replay types
 *   # text     a caption shown between commands
 *   \<text>    a leading backslash makes the rest of the line literal output
 *              (so output that starts with `$` or `#` is written `\$ ...`)
 *   anything   output of the preceding command; blank lines are kept
 *
 * One trailing newline at the end of the file is ignored. Output lines that
 * appear before the first command or caption have nothing to belong to and are
 * dropped.
 *
 * @param {string} text - Session file contents
 * @returns {Array<{type: 'command'|'caption', text: string, output: string[]}>}
 */
export function parseSession(text) {
  const source = String(text ?? '').replace(/\r\n?/g, '\n').replace(/\n$/, '');
  if (source === '') return [];

  const steps = [];
  for (const line of source.split('\n')) {
    if (line.startsWith('$ ')) {
      steps.push({ type: 'command', text: line.slice(2), output: [] });
    } else if (line.startsWith('# ')) {
      steps.push({ type: 'caption', text: line.slice(2), output: [] });
    } else if (steps.length) {
      steps[steps.length - 1].output.push(line.startsWith('\\') ? line.slice(1) : line);
    }
  }
  return steps;
}
