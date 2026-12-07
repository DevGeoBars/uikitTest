import { Grid as GridComponent } from '@tflex/uikit'
import { useRef, useState } from 'react'

import { generateProjectIds } from '@/__mocks__'
import { fetchData, fetchHardData } from '@/components/helpers/fetchData'
import { useConfig } from '@/components/hooks/useConfig'

export const DataGrid = () => {
  const [data] = useState(() => generateProjectIds(200))
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { config } = useConfig()

  return (
    <div ref={scrollContainerRef} className="progressive-grid-viewport">
      <GridComponent
        data={data}
        config={config}
        dragAndDrop
        scrollContainerRef={scrollContainerRef}
        onNeedData={async (items, { onDataReceived }) => {
          const basicRows = await fetchData()
          const basicByGuid = new Map(basicRows.map((row) => [row.guid, row]))
          onDataReceived(items.map((item) => basicByGuid.get(item.guid) ?? item))

          const additionalRows = await fetchHardData()
          const additionalByGuid = new Map(additionalRows.map((row) => [row.guid, row]))
          onDataReceived(items.map((item) => additionalByGuid.get(item.guid) ?? item))
        }}
        lazyRender={{
          chunkSize: 20,
          chunksVisibleBuffer: 1,
        }}
      />
    </div>
  )
}
