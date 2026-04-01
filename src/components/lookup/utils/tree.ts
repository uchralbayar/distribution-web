import type { TreeOption } from "../types/base"

export type SelectionState = "checked" | "indeterminate" | "none"

export function getDescendants<TId extends string | number>(node: TreeOption<TId>): TId[] {
  if (!node.children?.length) return []
  return node.children.flatMap((c) => [c.id, ...getDescendants(c)])
}

export function findNode<TId extends string | number>(
  roots: TreeOption<TId>[],
  id: TId
): TreeOption<TId> | null {
  for (const n of roots) {
    if (n.id === id) return n
    if (n.children?.length) {
      const hit = findNode(n.children, id)
      if (hit) return hit
    }
  }
  return null
}

export function findPath<TId extends string | number>(
  roots: TreeOption<TId>[],
  id: TId,
  path: TreeOption<TId>[] = []
): TreeOption<TId>[] | null {
  for (const n of roots) {
    const p = [...path, n]
    if (n.id === id) return p
    if (n.children?.length) {
      const hit = findPath(n.children, id, p)
      if (hit) return hit
    }
  }
  return null
}

export function findNearestSelectedAncestorId<TId extends string | number>(
  roots: TreeOption<TId>[],
  id: TId,
  selected: Set<TId>
): TId | null {
  const path = findPath(roots, id)
  if (!path) return null
  for (let i = path.length - 2; i >= 0; i--) {
    const anc = path[i]
    if (selected.has(anc.id)) return anc.id
  }
  return null
}

export function getSelectionState<TId extends string | number>(
  node: TreeOption<TId>,
  selected: Set<TId>,
  ancestorSelected = false
): SelectionState {
  const selfSelected = ancestorSelected || selected.has(node.id)
  if (!node.children?.length) return selfSelected ? "checked" : "none"
  const states = node.children.map((c) => getSelectionState(c, selected, selfSelected))
  if (states.every((s) => s === "checked")) return "checked"
  if (states.every((s) => s === "none")) return selfSelected ? "checked" : "none"
  return "indeterminate"
}

// Compact rule: if entire subtree effectively selected, keep only parent id
export function normalizeSelection<TId extends string | number>(
  roots: TreeOption<TId>[],
  selected: Set<TId>
): Set<TId> {
  const next = new Set(selected)

  const visit = (node: TreeOption<TId>, ancestorSelected = false): boolean => {
    const selfSelected = ancestorSelected || next.has(node.id)
    if (!node.children?.length) return selfSelected

    let allChildrenEffective = true
    for (const c of node.children) {
      const childAll = visit(c, selfSelected)
      allChildrenEffective = allChildrenEffective && childAll
    }

    if (allChildrenEffective) {
      for (const id of getDescendants(node)) next.delete(id)
      next.add(node.id)
      return true
    }
    return selfSelected
  }

  for (const r of roots) visit(r, false)
  return next
}
