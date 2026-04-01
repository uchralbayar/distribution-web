import { CustomerSummaryResponse } from "../../types/CustomerSummaryResponse"
import { DeleteCustomerDialog } from "../customer-actions/dialogs/delete-customer-dialog"
import { EditCustomerSheet } from "../customer-actions/dialogs/edit-customer-sheet"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DeleteButtonContent } from "@/shared/buttons/contents/delete-button-content"
import { EditButtonContent } from "@/shared/buttons/contents/edit-button-content"
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"

interface IProps {
  customer: CustomerSummaryResponse
}

export function RowActions({ customer }: IProps) {
  const { open, pending, handleMenuOpenChange, handleSelect, handleOpenChange, handlePendingChange, handleChange } =
    useMenuActionState<"edit" | "delete">()

  return (
    <>
      <DropdownMenu onOpenChange={handleMenuOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px]">
          <DropdownMenuItem onSelect={() => handleSelect("edit")} disabled={pending.edit}>
            <EditButtonContent isPending={pending.edit} />
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => handleSelect("delete")} disabled={pending.delete}>
            <DeleteButtonContent isPending={pending.delete} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditCustomerSheet
        id={customer.id}
        open={open.edit}
        onOpenChange={(v) => handleOpenChange("edit", v)}
        onPendingChange={(v) => handlePendingChange("edit", v)}
        onSaved={handleChange}
      />

      <DeleteCustomerDialog
        id={customer.id}
        text={customer.name ?? customer.code}
        open={open.delete}
        onOpenChange={(v) => handleOpenChange("delete", v)}
        onPendingChange={(v) => handlePendingChange("delete", v)}
        onDeleted={handleChange}
      />
    </>
  )
}
