import type { Test } from '@lvce-editor/test-with-playwright'
export const action = async (
  Command: Readonly<Parameters<Test>[0]['Command']>,
  name: string,
  value?: string,
): Promise<void> => {
  const states = (await Command.execute('Viewlet.getAllStates')) as Readonly<
    Record<string, { readonly viewId: string; readonly uid: number }>
  >
  const view = Object.values(states).find(
    (entry) => entry.viewId === 'notebook.views.notebook',
  )
  if (!view) throw new Error('Notebook view not found')
  await Command.execute(
    'Viewlet.executeViewletCommand',
    view.uid,
    'handleViewCommand',
    value === undefined ? 'handleNotebookAction' : 'handleNotebookInput',
    name,
    ...(value === undefined ? [] : [value]),
  )
}
