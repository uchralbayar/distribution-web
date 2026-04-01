import ShipmentBillDesignTable from "./ShipmentBillDesignTable"
import { Label } from "@/components/ui/label"
import AddressSelect from "@/features/addresses2/components/address-select"
// import ShipmentBillTable from "./ShipmentBillTable"
import React, { useEffect, useState } from "react"

type MyState = {
  orders: any[] // like this
}

export class ShipmentBillDesign extends React.Component<
  {
    shipment: any
  },
  MyState
> {
  constructor(props: any) {
    super(props)
    this.state = { orders: [] }
  }
  componentDidMount() {
    // var order: IOrderResponse[] = []
    // let test: any = []
    // this.props.shipment.directions.forEach((x) => {
    //   order.concat(x.orders)
    //   test = [...test, ...x.orders]
    // })
    this.setState({ orders: this.props.shipment.orders })
  }

  render() {
    return (
      <div className="h-full w-full bg-[gray]">
        <div className="m-[0 auto] h-[842px] w-[800px] bg-[white] py-2">
          <h1 className="mt-4 text-center text-sm font-bold" onClick={() => console.log(this.state)}>
            Ачилт хийгдсэний дараа хэвлэх баримт
          </h1>
          {(this.state.orders as any[]) &&
            this.state.orders.map((order) => (
              <div key={order.id} className="mx-auto grid w-[700px] justify-center gap-2 py-4">
                <div className="grid grid-cols-12 items-center">
                  <Label className="col-span-2 text-xs">Баримтын дугаар:</Label>
                  <div className="col-span-2 text-xs">{order.number}</div>
                  <Label className="col-span-1 text-xs">Түгээгч:</Label>
                  <div className="col-span-4 text-xs">{this.props.shipment.distributor?.firstName}</div>
                  <Label className="col-span-1 text-xs">Утас:</Label>
                  <div className="col-span-2 text-xs">{order.customerPhones}</div>
                  <Label className="col-span-2 pt-2 text-xs">Хүргэх хаяг:</Label>
                  <div className="col-span-7 pt-2 text-xs">
                    <AddressSelect
                      defaultValue={order.customerAddress}
                      className="col-span-3 cursor-not-allowed opacity-50 hover:bg-opacity-50"
                    />
                  </div>
                  <Label className="col-span-1 pt-2 text-xs">Огноо:</Label>
                  <div className="col-span-2 pt-2 text-xs">{order.date}</div>
                </div>
                <div className="mx-auto w-[700px]">
                  <ShipmentBillDesignTable orderItems={order.lineItems} />
                </div>
              </div>
            ))}
        </div>
      </div>
    )
  }
}
