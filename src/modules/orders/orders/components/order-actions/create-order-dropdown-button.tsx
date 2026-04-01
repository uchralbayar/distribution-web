import { CreateAddressOrderSheet } from "./dialogs/create-address-order-sheet"
import { CreateChannelOrderSheet } from "./dialogs/create-channel-order-sheet"
import { CreateMovementOrderSheet } from "./dialogs/create-movement-order-sheet"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreateButtonContent } from "@/shared/buttons/contents/create-button-content"
import { useMenuActionState } from "@/shared/hooks/useMenuActionState"
import React from "react"

type Props = {
  onSaved?: () => void
}

export function CreateOrderDropdownButton({ onSaved }: Props) {
  const {
    open,
    pending,
    isAnyPending,
    handleMenuOpenChange,
    handleSelect,
    handleOpenChange,
    handlePendingChange,
    handleChange,
  } = useMenuActionState<"address" | "channel" | "movement">({ onChange: onSaved })

  return (
    <>
      <DropdownMenu onOpenChange={handleMenuOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button>
            <CreateButtonContent text="Шинэ захиалга үүсгэх" isPending={isAnyPending} />
          </Button>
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
        onSaved={handleChange}
      />

      <CreateChannelOrderSheet
        open={open.channel}
        onOpenChange={(v) => handleOpenChange("channel", v)}
        onPendingChange={(v) => handlePendingChange("channel", v)}
        onSaved={handleChange}
      />

      <CreateMovementOrderSheet
        open={open.movement}
        onOpenChange={(v) => handleOpenChange("movement", v)}
        onPendingChange={(v) => handlePendingChange("movement", v)}
        onSaved={handleChange}
      />
    </>
  )
}
