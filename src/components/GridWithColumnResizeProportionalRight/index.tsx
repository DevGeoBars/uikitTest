import { Grid, NameCell } from '@tflex/uikit';
import type { TGridConfig, TGridProps, TGridWidthMode } from '@tflex/uikit/components/Grid/types';
import { useMemo } from 'react';

import { generateProjectData } from './mock';
import type { ProjectData } from './types';

type GridWithColumnResizeAndDragProps = Pick<TGridProps<ProjectData>, 'onRowClick'> & {
  gridWidth?: TGridWidthMode;
  enableResize?: boolean;
  enableColumnDrag?: boolean;
};

const createResizableConfig = (gridWidth: TGridWidthMode, enableColumnDrag: boolean): TGridConfig<ProjectData> => ({
  treeColumn: false,
  rowHeight: 40,
  resizeColumn: true,
  gridWidth,
  columnDrag: enableColumnDrag,
  defaultMinColumnWidth: 100,
  columns: [
    {
      key: 'type',
      header: 'Тип',
      width: 'minmax(120px, 1fr)',
      cell: NameCell,
      resizable: true,
      draggable: enableColumnDrag,
      groupTitle: null,
    },
    {
      key: 'name',
      header: 'Наименование',
      width: 'minmax(200px, 2fr)',
      cell: NameCell,
      resizable: true,
      draggable: enableColumnDrag,
      groupTitle: null,
    },
    {
      key: 'denotation',
      header: 'Обозначение',
      width: 'minmax(140px, 1fr)',
      cell: NameCell,
      resizable: true,
      draggable: enableColumnDrag,
      groupTitle: null,
    },
    {
      key: 'mainscheduledplan_progress',
      header: '% выполнения',
      width: 'minmax(120px, 1fr)',
      resizable: true,
      draggable: enableColumnDrag,
      groupTitle: null,
    },
    {
      key: 'result',
      header: 'Результат',
      width: 'minmax(150px, 1fr)',
      cell: NameCell,
      resizable: true,
      draggable: enableColumnDrag,
      groupTitle: null,
    },
  ],
});

export const GridWithColumnResizeProportionalRight = (props: GridWithColumnResizeAndDragProps) => {
  const data = useMemo(() => generateProjectData('none').slice(0, 30), []);
  const config = useMemo(() => createResizableConfig('proportionalRight', false), []);

  return (
    <Grid<ProjectData>
      data={data}
      config={config}
      treeConfig={false}
      selectedColumn={false}
      dragAndDrop={false}
      onRowClick={props.onRowClick}
    />
  );
};
