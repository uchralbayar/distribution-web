import OrderSummaryBillDesignTable from "./OrderSummaryBillDesignTable"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import React, { useEffect, useState } from "react"

export class OrderSummaryBillDesign extends React.Component<{
  orders?: any[]
  onOrderChanged: () => void
}> {
  render() {
    return (
      <div className="h-[80%] w-[80%] bg-[gray]">
        <div className="m-[0 auto] h-[842px] w-[800px] bg-[white] py-2">
          <h1 className="mt-4 text-center text-sm font-bold" onClick={() => console.log(this.state)}>
            Захиалга хэвлэх баримт
          </h1>
          {this.props.orders?.map((order?) => (
            <div key={order?.id} className="mx-auto grid w-[700px] justify-center gap-2 py-4">
              <div className="grid grid-cols-12 items-center justify-center gap-1">
                <Label className="col-span-2 text-xs">Захиалгын дугаар:</Label>
                <div className="col-span-2 text-xs">{order?.number}</div>
                <Label className="col-span-2 text-xs">Огноо:</Label>
                <div className="col-span-2 text-xs">{order?.date.value}</div>
                <Label className="col-span-2 text-xs">Чухалын зэрэг:</Label>
                <div className="col-span-2 text-xs">{order?.priority.description}</div>
                {order?.toLocation.isDivision == false && (
                  <>
                    <Label className="col-span-2 text-xs">Харилцагчийн хаяг:</Label>
                    <div className="col-span-2 text-xs">{order?.toLocation.customer?.address}</div>
                    <Label className="col-span-2 text-xs">Харилцагчийн утас:</Label>
                    <div className="col-span-2 text-xs">
                      {/* {order?.toLocation.customer?.phones.map((phone, key) => (
                        <div key={key}>{phone}</div>
                      ))} */}
                    </div>
                    <Label className="col-span-2 text-xs">Харилцагчийн нэр:</Label>
                    <div className="col-span-2 text-xs">{order?.toLocation.customer?.name}</div>
                    <Label className="col-span-2 text-xs">Тэмдэглэл:</Label>
                    <div className="col-span-2 text-xs">{order?.toLocation.customer?.note}</div>
                  </>
                )}
                {order?.toLocation.isDivision == true && (
                  <>
                    <Label className="col-span-2 text-xs">Хаяг:</Label>
                    <div className="col-span-2 text-xs">{order?.toLocation.division?.name}</div>
                  </>
                )}
                <Label className="col-span-2 text-xs">Мессеж:</Label>
                <div className="col-span-2 text-xs">
                  {order?.toLocation.customer?.deliveryMessage.status.description}
                </div>
                <Label className="col-span-2 text-xs">Төлөв:</Label>
                <div className="col-span-2 text-xs">{order?.status.description}</div>
                <Label className="col-span-2 text-xs">Үүсгэсэн хэрэглэгч:</Label>
                <div className="col-span-2 text-xs">{order?.createdBy}</div>
                <Label className="col-span-2 text-xs">Үүсгэсэн огноо:</Label>
                <div className="col-span-2 text-xs">{order?.createdAt}</div>
              </div>
              <div className="mx-auto w-[700px]">
                <OrderSummaryBillDesignTable orderId={order?.id} status={order.status.id} />
              </div>
              <Separator className="my-4" />
            </div>
          ))}
        </div>
      </div>
    )
  }
}
