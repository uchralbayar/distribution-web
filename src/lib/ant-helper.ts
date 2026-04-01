import { IAntData, IAntTreeData } from "@/types/ant-data-types"

export function AntPrepareData<T extends IAntData & { id: string }>(data?: T[]): T[] {
  if (!data) {
    return []
  }
  data.forEach((item) => (item.key = item.id))
  return data
}

export function AntPrepareTreeData<T extends IAntTreeData<T> & { id: string }>(data?: T[]): T[] {
  if (!data) {
    return []
  }
  data.forEach((item) => (item = prepareItem(item)))
  return data
}

function prepareItem<T extends IAntTreeData<T> & { id: string }>(item: T): T {
  item.key = item.id
  if (item.children.length > 0) {
    item.children.forEach((child) => (child = prepareItem(child)))
  }
  return item
}
