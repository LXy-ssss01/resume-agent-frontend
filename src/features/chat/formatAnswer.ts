// The chat displays plain text, including while Markdown is still streaming.
export function formatAnswer(text: string): string {
  return text.split('\\*').join('*').split('**').join('');
}
