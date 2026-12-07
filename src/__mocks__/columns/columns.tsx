


import FOLDER_LOGO from '@/assets/folderSSO.svg'

import { createColumnCell, type TGridColumnConfig } from '@tflex/uikit'
import type { ProjectItemSimple } from "@/models";

const INFO_GROUP_TITLE = 'Основная информация'
const DATES_GROUP_TITLE = 'Сроки'
const EFFECT_GROUP_TITLE = 'Прогресс'

const textCell = (key: keyof ProjectItemSimple) =>
  createColumnCell<Partial<ProjectItemSimple>>({
    kind: 'string',
    getValue: (item) => item[key],
  })

export const columns: TGridColumnConfig<Partial<ProjectItemSimple>>[] = [
  {
    key: 'id',
    cell: textCell('id'),
    header: 'ID',
    width: 'minmax(56px, 0.5fr)',
    minWidth: 56,
  },
  {
    key: 'photo',
    header: 'Фото',
    width: 'minmax(56px, 0.5fr)',
    minWidth: 56,
    cell: (props) => {
      return (
        <div
          style={{ height: '100%', width: '100%' }}
          className={'folder-column'}>
          <img src={FOLDER_LOGO} alt={props.item.photo} />
        </div>
      )
    },
  },
  {
    groupTitle: INFO_GROUP_TITLE,
    header: 'Наименование',
    key: 'name',
    cell: (props) => {
      return (
        <div>

          {props.item.name}
        </div>
      )
    },
    width: 'minmax(136px, 2fr)',
  },
  {
    groupTitle: INFO_GROUP_TITLE,
    header: 'ФИО',
    key: 'responsiblePerson',
    cell: textCell('responsiblePerson'),
    width: 'minmax(104px, 1fr)',
  },
  {
    groupTitle: INFO_GROUP_TITLE,
    header: 'Тип',
    key: 'type',
    cell: textCell('type'),
    width: 'minmax(96px, 1fr)',
  },

  {
    groupTitle: INFO_GROUP_TITLE,
    header: 'Обозначение',
    key: 'denotation',
    cell: textCell('denotation'),
    width: 'minmax(120px, 1fr)',
  },

  {
    groupTitle: DATES_GROUP_TITLE,
    header: 'Начало',
    key: 'startDate',
    cell: textCell('startDate'),
    width: 'minmax(92px, 1fr)',
  },
  {
    groupTitle: DATES_GROUP_TITLE,
    header: 'Окончание',
    key: 'endDate',
    cell: textCell('endDate'),
    width: 'minmax(92px, 1fr)',
  },
  {
    groupTitle: DATES_GROUP_TITLE,
    header: 'Длительность',
    key: 'projectTime',
    cell: textCell('projectTime'),
    width: 'minmax(92px, 1fr)',
  },
  {
    groupTitle: EFFECT_GROUP_TITLE,
    header: '% выполнения',
    key: 'progress',
    cell: textCell('progress'),
    width: 'minmax(92px, 1fr)',
  },
  {
    groupTitle: EFFECT_GROUP_TITLE,
    header: 'Результат',
    key: 'result',
    cell: textCell('result'),
    width: 'minmax(104px, 1fr)',
  },
  {
    groupTitle: null,
    header: 'Цель',
    key: 'goal',
    cell: textCell('goal'),
    width: 'minmax(104px, 1fr)',
  },
]

export const columnsTree: TGridColumnConfig<Partial<ProjectItemSimple>>[] =
  [
    {
      key: 'photo',
      header: 'Фото',
      width: 'minmax(56px, 0.5fr)',
      draggable: true,
      cell: (props) => {
        return (
          <div
            style={{ height: '100%', width: '100%' }}
            className={'folder-column'}>
            <img src={FOLDER_LOGO} alt={props.item.photo} />
          </div>
        )
      },
      isTreeColumn: true,
    },
    {
      draggable: true,
      groupTitle: INFO_GROUP_TITLE,
      header: 'Наименование',
      key: 'name',
      cell: textCell('name'),
      width: 'minmax(136px, 2fr)',
    },
    {
      draggable: true,
      groupTitle: INFO_GROUP_TITLE,
      header: 'ФИО',
      key: 'responsiblePerson',
      cell: textCell('responsiblePerson'),
      width: 'minmax(104px, 1fr)',
    },
    {
      draggable: true,
      groupTitle: INFO_GROUP_TITLE,
      header: 'Тип',
      key: 'type',
      cell: textCell('type'),
      width: 'minmax(96px, 1fr)',
    },

    {
      draggable: true,
      groupTitle: INFO_GROUP_TITLE,
      header: 'Обозначение',
      key: 'denotation',
      cell: textCell('denotation'),
      width: 'minmax(120px, 1fr)',
    },
  ]
