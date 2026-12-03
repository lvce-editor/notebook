export const notebookTitle = (dirty: boolean): string =>
  `Notebook${dirty ? ' •' : ''}`

export const cellSource = (index: number): string => `Cell ${index} source`
