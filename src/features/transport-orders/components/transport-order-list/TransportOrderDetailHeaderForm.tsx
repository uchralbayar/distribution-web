"use client"

import { ITransportOrderResponse } from "../../types/Responses/IOrderResponse"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"

interface IProps {
  transportOrder: ITransportOrderResponse
}

const TransportOrderDetailHeaderForm: React.FC<IProps> = ({ transportOrder }) => {
  return (
    <div className="grid gap-5">
      <form className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="date">Огноо</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="date"
            type="date"
            value={transportOrder?.date}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="significanceDescription">Ангилал</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="significanceDescription"
            value={transportOrder?.significanceDescription}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="statusDescription">Төрөл</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="statusDescription"
            value={transportOrder?.statusDescription}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="fromAddress">Хаанаас</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="fromAddress"
            value={transportOrder?.fromAddress}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="toAddress">Хаашаа</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="toAddress"
            value={transportOrder?.toAddress}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="createdBy">Ажилтан</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="createdBy"
            value={transportOrder?.createdBy}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="divisionId">Салбар</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="divisionId"
            value={transportOrder?.division.name}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="number">Эзэлхүүн /м3/</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="number"
            value={transportOrder?.volume}
            disabled={true}
          />
        </div>
        <div className="grid w-full grid-cols-3 items-center gap-1.5 sm:grid-cols-1 md:grid-cols-4">
          <Label htmlFor="number">Жин /тн/</Label>
          <Input
            className="col-span-2 md:col-span-3"
            id="number"
            value={transportOrder?.weight}
            disabled={true}
          />
        </div>
      </form>
    </div>
  )
}

export default TransportOrderDetailHeaderForm
