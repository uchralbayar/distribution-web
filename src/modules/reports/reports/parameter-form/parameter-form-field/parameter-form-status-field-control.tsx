import { LookupFacet } from "@/components/lookup"
import { MovementTypeAdapter } from "@/modules/orders/constants/MovementTypeAdapter"
import { OrderStatusAdapter } from "@/modules/orders/constants/OrderStatusAdapter"
import { OrderTypeAdapter } from "@/modules/orders/constants/OrderTypeAdapter"
import React from "react"
import { ControllerRenderProps } from "react-hook-form/dist/types/controller"

interface IProps {
  title: string
  statusType: string
  field: ControllerRenderProps<any, string>
}

export const ParameterFormStatusFieldControl: React.FC<IProps> = ({ title, statusType, field }) => {
  switch (statusType) {
    case "OrderStatus":
      return (
        <LookupFacet
          title={title}
          adapter={OrderStatusAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "OrderType":
      return (
        <LookupFacet
          title={title}
          adapter={OrderTypeAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "MovementType":
      return (
        <LookupFacet
          title={title}
          adapter={MovementTypeAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    default:
      return null
  }
}
