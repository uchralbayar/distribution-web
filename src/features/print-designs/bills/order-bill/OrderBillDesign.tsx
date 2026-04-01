import OrderBillDesignTable from "./OrderBillDesignTable"
import { Label } from "@/components/ui/label"
import AddressSelect from "@/features/addresses2/components/address-select"
import React, { useEffect, useState } from "react"

export class OrderBillDesign extends React.Component<{
  order: any
  onOrderChanged: () => void
}> {
  render() {
    return (
      <div className="h-full w-full bg-[gray]">
        <div className="m-[0 auto] h-[842px] w-[800px] bg-[white] py-2">
          <h1 className="mt-4 text-center text-sm font-bold" onClick={() => console.log(this.state)}>
            Захиалга хэвлэх баримт
          </h1>
          <div key={this.props.order.id} className="mx-auto grid w-[700px] justify-center gap-2 py-4">
            <div className="grid grid-cols-12 items-center justify-center gap-1">
              <Label className="col-span-2 text-xs">Захиалгын дугаар:</Label>
              <div className="col-span-2 text-xs">{this.props.order.number}</div>
              <Label className="col-span-2 text-xs">Огноо:</Label>
              <div className="col-span-2 text-xs">{this.props.order.date}</div>
              {/* <Label className="col-span-2 text-xs">Төрөл:</Label>
              <div className="col-span-2 text-xs">{this.props.order.typeDescription}</div> */}
              <Label className="col-span-2 text-xs">Чухалын зэрэг:</Label>
              <div className="col-span-2 text-xs">{this.props.order.status.description}</div>
              <Label className="col-span-2 text-xs">Харилцагчийн нэр:</Label>
              <div className="col-span-2 text-xs">{this.props.order.customerName}</div>
              <Label className="col-span-2 text-xs">Харилцагчийн утас:</Label>
              <div className="col-span-2 text-xs">{this.props.order.customerPhones}</div>
              <Label className="col-span-2 text-xs">Харилцагчийн тэмдэглэл:</Label>
              <div className="col-span-2 text-xs">{this.props.order.customerNote}</div>
              {/* <Label className="col-span-2 text-xs">Мессеж:</Label>
              <div className="col-span-2 text-xs">
                {this.props.order.toCustomer?.deliveryMessage.statusDescription}
              </div> */}
              <Label className="col-span-2 text-xs">Төлөв:</Label>
              <div className="col-span-2 text-xs">{this.props.order.status.description}</div>
              {/* <Label className="col-span-2 text-xs">Нийт эзэлхүүн /м3/:</Label>
              <div className="col-span-2 text-xs">{this.props.order.totalVolume}</div>
              <Label className="col-span-2 text-xs">Нийт жин /кг/:</Label>
              <div className="col-span-2 text-xs">{this.props.order.totalWeight}</div> */}
              {/* <Label className="col-span-2 text-xs">Үүсгэсэн хэрэглэгч:</Label>
              <div className="col-span-2 text-xs">{this.props.order.createdBy}</div>
              <Label className="col-span-2 text-xs">Үүсгэсэн огноо:</Label>
              <div className="col-span-2 text-xs">{this.props.order.createdAt}</div>
              <Label className="col-span-2 text-xs">Зассан хэрэглэгч:</Label>
              <div className="col-span-2 text-xs">{this.props.order.updatedBy}</div>
              <Label className="col-span-2 text-xs">Зассан огноо:</Label>
            <div className="col-span-2 text-xs">{this.props.order.updatedAt}</div> */}
              <Label className="col-span-2 text-xs">Үүсгэсэн салбар:</Label>
              <div className="col-span-2 text-xs">{this.props.order.createdByDivision?.name}</div>
              <Label className="col-span-2 text-xs">Харилцагчийн хаяг:</Label>
              <div className="col-span-2 text-xs">
                <AddressSelect
                  defaultValue={this.props.order.customerAddress}
                  className="col-span-3 cursor-not-allowed opacity-50 hover:bg-opacity-50"
                />
              </div>
            </div>
            <div className="mx-auto w-[700px]">
              <OrderBillDesignTable
                orderItems={this.props.order.lineItems}
                status={this.props.order.status.id}
              />
            </div>
          </div>
        </div>
      </div>
    )
  }
}
