export const PageFileFallbackConstants = [
  {
    name: 'Только Fallback',
    mode: 'fallback' as const,
    extension: 'pdf',
    fileName: 'report.pdf',
  },
  {
    name: 'Битый View',
    mode: 'broken' as const,
    extension: 'png',
    fileName: 'cover.png',
  },
  {
    name: 'delayMs',
    mode: 'delay' as const,
    extension: 'docx',
    fileName: 'brief.docx',
  },
];