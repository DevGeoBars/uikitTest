import type { TGridConfig } from '@tflex/uikit'

import { columns, columnsTree } from '@/__mocks__'
import type { ProjectItemSimple } from '@/models'

const sharedConfig = {
  rowHeight: 48,
  resizeColumn: true,
  gridWidth: 'proportionalRight',
  defaultMinColumnWidth: 72,
} satisfies Partial<TGridConfig<Partial<ProjectItemSimple>>>

const gridConfig = { ...sharedConfig, columns }
const treeConfig = { ...sharedConfig, columns: columnsTree }

export const useConfig = () => ({ config: gridConfig })

export const useTreeConfig = () => ({ config: treeConfig })
