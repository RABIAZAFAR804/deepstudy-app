/** Download real generated notes as a Markdown file the student can keep. */
export function downloadNotesFile(fileName: string, title: string, body: string): void {
  const safeName = fileName.replace(/\.pdf$/i, '').replace(/[^\w\- ]+/g, '').trim() || 'deepstudy-notes';
  const content = `# ${title}\n\n${body}\n\n---\nGenerated with DeepStudy.\n`;
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
