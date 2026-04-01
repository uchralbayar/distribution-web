import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ProductResponse } from "@/modules/orders/orders/components/order-detail/product-list/product-schema"
import React from "react"

interface IProps {
  orderItems?: ProductResponse[]
}

const ShipmentBillDesignTable: React.FC<IProps> = ({ orderItems }) => {
  return (
    <div className="my-4 border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px] text-xs font-bold">Барааны код</TableHead>
            <TableHead className="w-[200px] text-xs font-bold">Барааны нэр</TableHead>
            <TableHead className="w-[100px] text-xs font-bold">Баркод</TableHead>
            <TableHead className="w-[100px] text-xs font-bold">Тоо ширхэг</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderItems?.map((order) => (
            <TableRow className="table-row" key={order.id}>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{order.productSku}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{order.productName}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{order.barcodeId}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{order.quantity}</div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default ShipmentBillDesignTable
