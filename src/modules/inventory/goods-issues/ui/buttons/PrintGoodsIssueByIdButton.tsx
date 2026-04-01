import { usePrintGoodsIssueById } from "../../data/use-cases/mutations/usePrintGoodsIssueById"
import { usePrintGoodsIssueByIdWithBarcode } from "../../data/use-cases/mutations/usePrintGoodsIssueByIdWithBarcode"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import React from "react"

type Props = {
  id: string
}

export function PrintGoodsIssueByIdButton({ id }: Props) {
  const { isPending, mutateAsync } = usePrintGoodsIssueById(id)
  const { isPending: isPendingBarcode, mutateAsync: mutateAsyncBarcode } =
    usePrintGoodsIssueByIdWithBarcode(id)

  const handleSubmit = async () => {
    try {
      const data = await mutateAsync()
      const url = URL.createObjectURL(new Blob([data], { type: "application/pdf" }))
      window.open(url, "_blank")
    } catch (error) {
      ErrorToast(error)
    }
  }

  const handleSubmitBarcode = async () => {
    try {
      const data = await mutateAsyncBarcode()
      const url = URL.createObjectURL(new Blob([data], { type: "application/pdf" }))
      window.open(url, "_blank")
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Баримт хэвлэх</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full">
        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer" onClick={handleSubmit} disabled={isPending}>
            Баркодгүй
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={handleSubmitBarcode}
            disabled={isPendingBarcode}
          >
            Баркодтой
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
