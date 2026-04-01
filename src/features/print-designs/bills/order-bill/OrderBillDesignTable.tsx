import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

interface IProps {
  orderItems?: any[]
  status: number
}

const OrderBillDesignTable: React.FC<IProps> = ({ orderItems, status }) => {
  return (
    <div className="my-4 border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px] text-xs font-bold">Барааны код</TableHead>
            <TableHead className="w-[200px] text-xs font-bold">Барааны нэр</TableHead>
            <TableHead className="w-[100px] text-xs font-bold">Баркод</TableHead>
            <TableHead className="w-[100px] text-xs font-bold">Бэлтгэх байршил</TableHead>
            <TableHead className="w-[100px] text-xs font-bold">Тоо ширхэг</TableHead>
            {status > 30 && <TableHead className="w-[100px] text-xs font-bold">Бэлдсэн тоо</TableHead>}
            {status >= 80 && (
              <>
                <TableHead className="w-[100px] text-xs font-bold">Хүргэгдсэн тоо</TableHead>
                <TableHead className="w-[100px] text-xs font-bold">Буцаагдсан тоо</TableHead>
              </>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderItems?.map((item) => (
            <TableRow className="table-row" key={item.id}>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{item.productSku}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{item.productName}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{item.barcodeId}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{item.divisionName}</div>
              </TableCell>
              <TableCell>
                <div className="flex h-full items-center text-[10px]">{item.quantity}</div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default OrderBillDesignTable
