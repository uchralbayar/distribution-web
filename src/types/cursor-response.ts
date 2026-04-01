export type CursorResponse<TItem> = {
  nextCursor: number | null
  items: TItem[]
}
