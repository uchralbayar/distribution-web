export interface IAntData {
  key: string
}

export interface IAntTreeData<T> extends IAntData {
  children: T[]
}
