import { generateTreeProjects } from '@/__mocks__/data/tree/treeGenerator'

export const fetchTreeData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return generateTreeProjects()
}
