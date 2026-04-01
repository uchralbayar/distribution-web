import { useCallback, useMemo, useRef, useState, useEffect } from "react"

export function useMenuActionState<D extends string>(args?: { onChange?: () => void }) {
  const { onChange } = args ?? {}

  const empty = useMemo(() => ({} as Record<D, boolean>), [])

  const [open, setOpen] = useState<Record<D, boolean>>(empty)
  const [pending, setPending] = useState<Record<D, boolean>>(empty)

  const rafRef = useRef<number | null>(null)
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMenuOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) setOpen(empty)
    },
    [empty]
  )

  const handleSelect = useCallback((d: D) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => setOpen({ [d]: true } as Record<D, boolean>))
  }, [])

  const handleOpenChange = useCallback(
    (d: D, isOpen: boolean) => {
      setOpen(isOpen ? ({ [d]: true } as Record<D, boolean>) : empty)
    },
    [empty]
  )

  const handlePendingChange = useCallback((d: D, value: boolean) => {
    setPending((prev) => ({ ...prev, [d]: value }))
  }, [])

  const handleChange = useCallback(() => {
    setOpen(empty)
    setPending(empty)
    onChange?.()
  }, [onChange, empty])

  const isAnyOpen = useMemo(() => Object.values(open).some(Boolean), [open])
  const isAnyPending = useMemo(() => Object.values(pending).some(Boolean), [pending])
  const isOpen = useCallback((d: D) => !!open[d], [open])

  return {
    open,
    setOpen,
    pending,
    handlePendingChange,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handleChange,
    isAnyOpen,
    isAnyPending,
    isOpen,
  }
}
