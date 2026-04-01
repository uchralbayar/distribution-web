import { SortingFn } from "@tanstack/react-table"

declare module "@tanstack/table-core" {
  interface SortingFns {
    toLocationSorting: SortingFn<unknown>
  }
}
