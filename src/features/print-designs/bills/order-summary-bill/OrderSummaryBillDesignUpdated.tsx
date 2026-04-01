import OrderSummaryBillDesignTableUpdated from "./OrderSummaryBillDesignTableUpdated"
import { TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table"
import React, { useEffect, useState } from "react"

export class OrderSummaryBillDesignUpdated extends React.Component<{
  orders?: any[]
  onOrderChanged: () => void
}> {
  render() {
    return (
      <div className="mx-auto w-[750px]">
        <h1 className="mt-4 text-center text-sm font-bold" onClick={() => console.log(this.state)}>
          Захиалга хэвлэх баримт
        </h1>
        <Table className="border-2 px-2">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[20px] text-xs font-bold">№</TableHead>
              <TableHead className="w-[250px] text-xs font-bold">Барааны код: Тоо</TableHead>
              <TableHead className="w-[100px] text-xs font-bold">Хаанаас гарах</TableHead>
              <TableHead className="w-[100px] text-xs font-bold">Хүргэх хаяг</TableHead>
              <TableHead className="w-[70px] text-xs font-bold">Үүсгэсэн салбар</TableHead>
              <TableHead className="w-[40px] text-xs font-bold">Харилцагчийн утас</TableHead>
              <TableHead className="w-[70px] text-xs font-bold">Харилцагчийн тэмдэглэл</TableHead>
              <TableHead className="w-[100px] text-xs font-bold">Огноо</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {this.props.orders?.map((order, index) => (
              <TableRow key={index}>
                <TableCell className="border align-top">
                  <div className=" text-[15px]">{index + 1}</div>
                </TableCell>
                <TableCell>
                  <OrderSummaryBillDesignTableUpdated orderId={order?.id} type={"item"} />
                </TableCell>
                <TableCell className="border align-top">
                  <OrderSummaryBillDesignTableUpdated orderId={order?.id} type={"fromDivision"} />
                </TableCell>
                <TableCell className="border align-top">
                  <div className=" text-[10px]">
                    {order?.toLocation.isDivision
                      ? order?.toLocation.division?.name
                      : order?.toLocation.customer?.address}
                  </div>
                </TableCell>
                <TableCell className="border align-top">
                  <div className="align-top text-[10px]">{order?.createdByDivision?.name}</div>
                </TableCell>
                {/* <TableCell className="border align-top">
                  <div className="align-top text-[10px]">
                    {order?.toLocation.customer?.phones.map((phone, key) => (
                      <div key={key}>{phone}</div>
                    ))}
                  </div>
                </TableCell> */}
                <TableCell className="border align-top">
                  <div className="align-top text-[10px]">{order?.toLocation.customer?.note}</div>
                </TableCell>
                <TableCell className="border align-top">
                  <div className="align-top text-[10px]">{order?.date.value}</div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }
}
