import type { ReactNode } from 'react'
import { Group, Panel, Separator } from 'react-resizable-panels'

import './index.scss'

type ResizePanelProps = {
  left: ReactNode
  right: ReactNode
}

export function ResizePanel({ left, right }: ResizePanelProps) {
  return (
    <Group className="resize-panel" orientation="horizontal">
      <Panel className="resize-panel__content" defaultSize="50%" minSize="10%">
        {left}
      </Panel>
      <Separator className="resize-panel__separator" aria-label="Ширина панелей" />
      <Panel className="resize-panel__content" defaultSize="50%" minSize="10%">
        {right}
      </Panel>
    </Group>
  )
}
