import { Grid as GridComponent } from '@tflex/uikit'
import { useRef, useState } from 'react'

import { generateTreeProjectsIds } from '@/__mocks__/data/tree/treeGenerator'
import { fetchTreeData } from '@/components/helpers/fetchTreeData'
import { useTreeConfig } from '@/components/hooks/useConfig'

export const TreeList = () => {
  const [data] = useState(generateTreeProjectsIds)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { config } = useTreeConfig()

  return (
    <div ref={scrollContainerRef} className="progressive-grid-viewport">
      <GridComponent
        data={data}
        config={config}
        dragAndDrop
        scrollContainerRef={scrollContainerRef}
        onNeedData={async (items, { onDataReceived }) => {
          const rows = await fetchTreeData()
          const rowsByGuid = new Map(rows.map((row) => [row.guid, row]))
          onDataReceived(items.map((item) => rowsByGuid.get(item.guid) ?? item))
        }}
        lazyRender={{
          chunkSize: 20,
          chunksVisibleBuffer: 1,
        }}
        treeConfig={{
          childrenSource: 'parent',
          expandAll: false,
          parentKey: 'parentId',
        }}
      />
    </div>
  )
}
