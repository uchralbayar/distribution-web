import { Separator } from "@/components/ui/separator"
import { useGetOrderById } from "@/modules/orders/orders/hooks/useGetOrderById"
import React from "react"

interface IProps {
  orderId?: string
  type: string
}

const OrderSummaryBillDesignTableUpdated: React.FC<IProps> = ({ orderId, type }) => {
  const { data, isLoading, error } = useGetOrderById(orderId ?? "")

  if (type == "item") {
    if (data?.id == "") {
      return <div className=" text-[10px]">Бараа хоосон</div>
    }

    return (
      <>
        {data?.lineItems?.map((item, i) => (
          <>
            {i !== 0 && <Separator className="" />}
            <div className=" text-[10px]">
              <div className="flex justify-between">
                <h4 className="text-left">{item.productSku}</h4>
                <h4 className="text-right">: {item.quantity}</h4>
              </div>
            </div>
          </>
        ))}
      </>
    )
  } else {
    return (
      <>
        {data?.lineItems?.map((item, i) => (
          <>
            {i !== 0 && <Separator className="" />}
            <div className=" text-[10px]">
              <div className="flex justify-between">
                <h4 className="text-left">{item.storageName}</h4>
              </div>
            </div>
          </>
        ))}
      </>
    )
  }
}

export default OrderSummaryBillDesignTableUpdated
