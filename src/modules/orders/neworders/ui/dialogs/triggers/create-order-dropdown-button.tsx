import { OrderType } from "../../../data/contracts/types/OrderType"
import { CreateAddressOrderSheet } from "../create-address-order-sheet"
import { CreateChannelOrderSheet } from "../create-channel-order-sheet"
import { CreateMovementOrderSheet } from "../create-movement-order-sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreateButton } from "@/shared/buttons/create-button"
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import React from "react"

export function CreateOrderDropdownButton() {
  const {
    open,
    pending,
    isAnyPending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<OrderType>()

  return (
    <>
      <DropdownMenu onOpenChange={handleMenuOpenChange}>
        <DropdownMenuTrigger asChild>
          <CreateButton text="Шинэ захиалга үүсгэх" isPending={isAnyPending} />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={() => handleSelect("address")} disabled={pending.address}>
            Хаяг
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => handleSelect("channel")} disabled={pending.channel}>
            Суваг
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => handleSelect("movement")} disabled={pending.movement}>
            Хөдөлгөөн
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <CreateAddressOrderSheet
        open={open.address}
        onOpenChange={(v) => handleOpenChange("address", v)}
        onPendingChange={(v) => handlePendingChange("address", v)}
        onSuccess={handleChange}
      />

      <CreateChannelOrderSheet
        open={open.channel}
        onOpenChange={(v) => handleOpenChange("channel", v)}
        onPendingChange={(v) => handlePendingChange("channel", v)}
        onSuccess={handleChange}
      />

      <CreateMovementOrderSheet
        open={open.movement}
        onOpenChange={(v) => handleOpenChange("movement", v)}
        onPendingChange={(v) => handlePendingChange("movement", v)}
        onSuccess={handleChange}
      />
    </>
  )
}
