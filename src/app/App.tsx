import { useState } from 'react'
import { Button, MultiIcon, MultiIconsName, Select } from '@tflex/uikit'

import {
  DataGrid,
  DataGridClassic,
  Dialog,
  GridWithColumnResizeProportionalRight,
  ResizePanel,
  TreeList,
  TreeListClassic,
  TreeViewTest,
} from '@/components'

import './App.css'

const examples = {
  gridWithOnNeedLoad: {
    label: 'Таблица с догрузкой',
    description: 'Прокрутите таблицу, чтобы увидеть, как загружаются данные и дополнительные столбцы.',
    content: <DataGrid />,
  },
  gridClassic: {
    label: 'Классическая таблица',
    description: 'Прокрутите таблицу до конца, чтобы добавить следующую страницу строк.',
    content: <DataGridClassic />,
  },
  columnResizeProportionalRight: {
    label: 'Пропорциональный ресайз колонок',
    description: 'Потяните границу колонки. Колонки справа компенсируют изменение, сохраняя общую ширину таблицы.',
    content: (
      <div className="column-resize-preview">
        <GridWithColumnResizeProportionalRight />
      </div>
    ),
  },
  treeWithOnNeedLoad: {
    label: 'Дерево с догрузкой',
    description: 'Иерархическое представление проектов с загрузкой данных по запросу.',
    content: <TreeList />,
  },
  treeListClassic: {
    label: 'Классическое дерево',
    description: 'Раскройте узлы, чтобы загрузить дочерние элементы.',
    content: <TreeListClassic />,
  },
  treeView: {
    label: 'TreeView',
    description: 'Раскрывайте папки и выбирайте элементы в отдельном дереве навигации.',
    content: <TreeViewTest id="1" />,
  },
  resizePanel: {
    label: 'Две панели',
    description: 'Перетащите разделитель или используйте стрелки, когда он в фокусе.',
    content: <ResizePanel
      left={
        <div className="column-resize-preview">
          <GridWithColumnResizeProportionalRight />
        </div>
      }
      right={
        <div className="column-resize-preview">
          <GridWithColumnResizeProportionalRight />
        </div>
      } />,
  },
}

type ExampleId = keyof typeof examples

const exampleOptions = (Object.keys(examples) as ExampleId[]).map((value) => ({
  value,
  label: examples[value].label,
}))

const dialogTools = [
  {
    id: 'save',
    title: 'Сохранить',
    icon: <MultiIcon name={MultiIconsName.Button_apply} />,
    onClick: ({ close }: { close: () => void }) => close(),
  },
]

function App() {
  const [selectedExample, setSelectedExample] = useState<ExampleId>('gridWithOnNeedLoad')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const example = examples[selectedExample]
  const closeDialog = () => setIsDialogOpen(false)

  return (
    <main className="showcase">
      <div className="showcase__layout">
        <header className="showcase__hero">
          <div className="showcase__brand">TFlex UI Kit</div>
          <h1>Таблицы и деревья</h1>
          <p>Интерактивные примеры загрузки данных, пагинации и навигации по проектам.</p>
        </header>

        <section className="showcase__workspace" aria-labelledby="example-heading">
          <header className="showcase__toolbar">
            <div className="showcase__intro">
              <h2 id="example-heading">{example.label}</h2>
              <p>{example.description}</p>
            </div>

            <div className="showcase__actions">
              <div className="showcase__picker">
                <label id="example-select-label" htmlFor="example-select">Пример</label>
                <Select<(typeof exampleOptions)[number], ExampleId>
                  id="example-select"
                  options={exampleOptions}
                  value={selectedExample}
                  optionLabel="label"
                  optionValue="value"
                  onChange={(value) => value && setSelectedExample(value)}
                />
              </div>

              <Button color="default" variant="outline" onClick={() => setIsDialogOpen(true)}>
                Открыть диалог
              </Button>
            </div>
          </header>

          <div className="showcase__preview" key={selectedExample}>
            {example.content}
          </div>
        </section>
      </div>

      <Dialog
        tools={dialogTools}
        visible={isDialogOpen}
        size={0.7}
        onClose={closeDialog}
        title={
          <span className="showcase__dialog-title">
            <MultiIcon name={MultiIconsName.MainPack_2020_folder} />
            Объект 1
          </span>
        }
        content={<p>Контент диалога</p>}
        footer={
          <div className="showcase__dialog-actions">
            <Button color="default" variant="text" onClick={closeDialog}>Отменить</Button>
            <Button color="primary" variant="contain" onClick={closeDialog}>Применить</Button>
          </div>
        }
      />
    </main>
  )
}

export default App
