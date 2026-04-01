"use client"

import { PagedTransportOrderSummaries } from "../../types/Responses/PagedTransportOrderSummaries"
import CancelTransportOrderButton from "./CancelTransportOrderButton"
import DeleteTransportOrderButton from "./DeleteTransportOrderButton"
import EditTransportOrderButton from "./EditTransportOrderButton"
import TransporOrderListTableLoading from "./TransporOrderListTableLoading"
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MoreHorizontal } from "lucide-react"
import Link from "next/link"
import React from "react"

interface IProps {
  isLoading: boolean
  error: any
  pagedTransportOrders?: PagedTransportOrderSummaries
  onTransportOrderChanged: () => void
}

const OrderListTable: React.FC<IProps> = ({
  isLoading,
  error,
  pagedTransportOrders,
  onTransportOrderChanged,
}) => {
  if (error) {
    return <div>Error message: {error.message}</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="table-row">
            <TableHead className="w-32">Огноо</TableHead>
            <TableHead className="w-28 text-left xl:table-cell">Ангилал</TableHead>
            <TableHead className="w-28 text-left xl:table-cell">Төрөл</TableHead>
            <TableHead className="hidden w-40 text-left lg:table-cell">Хаанаас</TableHead>
            <TableHead className="hidden w-40 text-left lg:table-cell">Хаашаа</TableHead>
            <TableHead className="hidden md:table-cell">Нийт эзэлхүүн /м3/</TableHead>
            <TableHead className="w-40 text-left xl:table-cell">Нийт жин /тн/</TableHead>
            <TableHead className="w-40 text-left xl:table-cell">Үүсгэсэн ажилтан</TableHead>
            <TableHead className="w-40 text-left xl:table-cell">Үүсгэсэн салбар</TableHead>
            <TableHead className="w-32 text-right">Үйлдэл</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <TransporOrderListTableLoading />}
          {!isLoading &&
            pagedTransportOrders?.items?.map((transportOrder) => (
              <TableRow
                className={
                  transportOrder.isCanceled == 1
                    ? " bg-secondary hover:bg-input dark:bg-secondary"
                    : "table-row "
                }
                key={transportOrder.id}
              >
                {/* <TableCell>{transportOrder.id}</TableCell> */}
                <TableCell>{transportOrder.date}</TableCell>
                <TableCell>{transportOrder.significanceDescription}</TableCell>
                <TableCell>{transportOrder.statusDescription}</TableCell>
                <TableCell className="hidden lg:table-cell">{transportOrder.fromAddress}</TableCell>
                <TableCell className="hidden lg:table-cell">{transportOrder.toAddress}</TableCell>
                <TableCell>{transportOrder.volume}</TableCell>
                <TableCell>{transportOrder.weight}</TableCell>
                <TableCell>{transportOrder.employeeName}</TableCell>
                <TableCell>{transportOrder.divisionName}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-4 md:gap-6">
                    <EditTransportOrderButton
                      transportOrder={transportOrder}
                      onTransportOrderUpdated={onTransportOrderChanged}
                    />
                    <CancelTransportOrderButton
                      disabled={transportOrder.isCanceled == 1}
                      transportOrder={transportOrder}
                      onTransportOrderCanceled={onTransportOrderChanged}
                    />
                    {/* <DeleteTransportOrderButton
                      transportOrder={transportOrder}
                      onTransportOrderDeleted={onTransportOrderChanged}
                    /> */}

                    <Link href={`transport-orders/${transportOrder.id}`}>
                      <MoreHorizontal className="w-5 cursor-pointer hover:text-blue-600" />
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
        <TableFooter className="border-t bg-secondary text-primary">
          <TableRow>
            <TableCell>{pagedTransportOrders?.itemCount ?? 0}</TableCell>
            <TableCell />
            <TableCell />
            <TableCell />
            <TableCell className="xl:table-cell"></TableCell>
            <TableCell className="text-left xl:table-cell">
              {pagedTransportOrders?.totalVolume ?? 0}
            </TableCell>
            <TableCell className="text-left lg:table-cell">
              {pagedTransportOrders?.totalWeight ?? 0}
            </TableCell>
            <TableCell className="hidden lg:table-cell"></TableCell>
            <TableCell className="hidden md:table-cell" />
            <TableCell />
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}

export default OrderListTable
