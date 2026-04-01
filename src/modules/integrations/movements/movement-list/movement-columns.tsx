import { SendComponent } from "../../../../components/send-component"
import { DifferenceStatusComponent } from "./difference-status-component"
import { MovementResponse } from "./movement-schema"
import { ResendAdjustIncomeToSapButton } from "./resend-buttons/resend-adjust-income-to-sap/resend-adjust-income-to-sap-button"
import { ResendAdjustIncomeButton } from "./resend-buttons/resend-adjust-income/resend-adjust-income-button"
import { ResendAdjustOutcomeToSapButton } from "./resend-buttons/resend-adjust-outcome-to-sap/resend-adjust-outcome-to-sap-button"
import { ResendAdjustOutcomeButton } from "./resend-buttons/resend-adjust-outcome/resend-adjust-outcome-button"
import { ResendIncomeToSapButton } from "./resend-buttons/resend-income-to-sap/resend-income-to-sap-button"
import { ResendIncomeButton } from "./resend-buttons/resend-income/resend-income-button"
import { ResendOutcomeToSapButton } from "./resend-buttons/resend-outcome-to-sap/resend-outcome-to-sap-button"
import { ResendOutcomeButton } from "./resend-buttons/resend-outcome/resend-outcome-button"
import { SendComponentContainer } from "./send-component-container"
import DataTableColumnHeader from "@/components/data-table/data-table-column-header"
import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import React from "react"

interface IProps {
  onChanged: () => void
}

export const MovementColumns = ({ onChanged }: IProps): ColumnDef<MovementResponse>[] => [
  {
    accessorKey: "Хөдөлгөөний дугаар",
    accessorFn: (value) => value.number,
    header: ({ column }) => <DataTableColumnHeader title="Хөдөлгөөний дугаар" column={column} />,
    cell: ({ row }) => (
      <Link href={`/integrations/movements/${row.original.id}`} className="font-semibold hover:text-info">
        {row.original.number}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "SAP дугаар",
    header: ({ column }) => <DataTableColumnHeader title="SAP дугаар" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.sapNumber}</div>,
    accessorFn: (value) => value.sapNumber,
  },
  {
    accessorKey: "Огноо",
    accessorFn: (value) => value.date,
    header: ({ column }) => <DataTableColumnHeader title="Огноо" column={column} />,
    cell: ({ row }) => <div className="whitespace-nowrap">{row.original.date}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Зарлагын байршил",
    accessorFn: (value) => value.outcomeStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Зарлагын байршил" column={column} />,
    cell: ({ row }) => (
      <div>{`${row.original.outcomeStorageCode} - ${row.original.outcomeStorageName}`}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Орлогын байршил",
    accessorFn: (value) => value.incomeStorageId,
    header: ({ column }) => <DataTableColumnHeader title="Орлогын байршил" column={column} />,
    cell: ({ row }) => <div>{`${row.original.incomeStorageCode} - ${row.original.incomeStorageName}`}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Бэлтгэн нийлүүлэгч",
    accessorFn: (value) => value.vendorId,
    header: ({ column }) => <DataTableColumnHeader title="Бэлтгэн нийлүүлэгч" column={column} />,
    cell: ({ row }) => (
      <div>{row.original.vendorId ? `${row.original.vendorCode} - ${row.original.vendorName}` : "-"}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Худалдан авалтын захиалгын дугаар",
    accessorFn: (value) => value.purchaseOrderId,
    header: ({ column }) => (
      <DataTableColumnHeader title="Худалдан авалтын захиалгын дугаар" column={column} />
    ),
    cell: ({ row }) => (
      <Link
        href={`/integrations/purchase-orders/${row.original.id}`}
        className="font-semibold hover:text-info"
      >
        {row.original.purchaseOrderNumber}
      </Link>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Зарлага илгээх",
    accessorFn: (value) => value.outcomeSend.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Зарлага илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponentContainer>
        <SendComponent
          status={row.original.outcomeSend.status}
          value={row.original.outcomeSend.value}
          error={row.original.outcomeSend.error}
        >
          <ResendOutcomeButton movementId={row.original.id} onDataChanged={onChanged} />
        </SendComponent>
        {row.original.outcomeSendToSap && (
          <SendComponent
            status={row.original.outcomeSendToSap.status}
            value={row.original.outcomeSendToSap.value}
            error={row.original.outcomeSendToSap.error}
            isSap
          >
            <ResendOutcomeToSapButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
      </SendComponentContainer>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Орлого илгээх",
    accessorFn: (value) => value.incomeSend.status.id,
    header: ({ column }) => <DataTableColumnHeader title="Орлого илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponentContainer>
        <SendComponent
          status={row.original.incomeSend.status}
          value={row.original.incomeSend.value}
          error={row.original.incomeSend.error}
        >
          <ResendIncomeButton movementId={row.original.id} onDataChanged={onChanged} />
        </SendComponent>
        {row.original.incomeSendToSap && (
          <SendComponent
            status={row.original.incomeSendToSap.status}
            value={row.original.incomeSendToSap.value}
            error={row.original.incomeSendToSap.error}
            isSap
          >
            <ResendIncomeToSapButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
      </SendComponentContainer>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Зөрүү төлөв",
    accessorFn: (value) => value.differenceStatus.id,
    header: ({ column }) => <DataTableColumnHeader title="Зөрүү төлөв" column={column} />,
    cell: ({ row }) => <DifferenceStatusComponent status={row.original.differenceStatus} />,
    enableSorting: false,
  },
  {
    accessorKey: "Зарлагын залруулга илгээх",
    accessorFn: (value) => value.adjustOutcomeSend?.status?.id,
    header: ({ column }) => <DataTableColumnHeader title="Зарлагын залруулга илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponentContainer>
        {row.original.adjustOutcomeSend?.status && (
          <SendComponent
            status={row.original.adjustOutcomeSend.status}
            value={row.original.adjustOutcomeSend.value}
            error={row.original.adjustOutcomeSend.error}
          >
            <ResendAdjustOutcomeButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
        {row.original.adjustOutcomeSendToSap?.status && (
          <SendComponent
            status={row.original.adjustOutcomeSendToSap.status}
            value={row.original.adjustOutcomeSendToSap.value}
            error={row.original.adjustOutcomeSendToSap.error}
            isSap
          >
            <ResendAdjustOutcomeToSapButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
      </SendComponentContainer>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Орлогын залруулга илгээх",
    accessorFn: (value) => value.adjustIncomeSend?.status?.id,
    header: ({ column }) => <DataTableColumnHeader title="Орлогын залруулга илгээх" column={column} />,
    cell: ({ row }) => (
      <SendComponentContainer>
        {row.original.adjustIncomeSend?.status && (
          <SendComponent
            status={row.original.adjustIncomeSend.status}
            value={row.original.adjustIncomeSend.value}
            error={row.original.adjustIncomeSend.error}
          >
            <ResendAdjustIncomeButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
        {row.original.adjustIncomeSendToSap?.status && (
          <SendComponent
            status={row.original.adjustIncomeSendToSap.status}
            value={row.original.adjustIncomeSendToSap.value}
            error={row.original.adjustIncomeSendToSap.error}
            isSap
          >
            <ResendAdjustIncomeToSapButton movementId={row.original.id} onDataChanged={onChanged} />
          </SendComponent>
        )}
      </SendComponentContainer>
    ),
    enableSorting: false,
  },
  {
    accessorKey: "Зөрүү тодорхойлсон",
    accessorFn: (value) => value.resolvedBy?.id,
    cell: ({ row }) => (
      <div>
        {row?.original.resolvedBy?.lastName} {row?.original.resolvedBy?.firstName}
      </div>
    ),
  },
  {
    accessorKey: "Зөрүү баталсан",
    accessorFn: (value) => value.approvedBy?.id,
    cell: ({ row }) => (
      <div>
        {row?.original.approvedBy?.lastName} {row?.original.approvedBy?.firstName}
      </div>
    ),
  },
  {
    accessorKey: "Зарлага хийсэн",
    accessorFn: (value) => value.outcomeBy,
    header: ({ column }) => <DataTableColumnHeader title="Зарлага хийсэн" column={column} />,
    cell: ({ row }) => <div>{row.original.outcomeBy}</div>,
    enableSorting: false,
  },
  {
    accessorKey: "Орлого хийсэн",
    accessorFn: (value) => value.incomeBy,
    header: ({ column }) => <DataTableColumnHeader title="Орлого хийсэн" column={column} />,
    cell: ({ row }) => <div>{row.original.incomeBy}</div>,
    enableSorting: false,
  },
]
