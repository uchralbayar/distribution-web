import { GoodsReceiptSchema } from "./goods-receipt-schema"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

interface IProps<TData> {
  row: Row<TData>
}

export function RowActions<TData>({ row }: IProps<TData>) {
  const goodsReceipt = GoodsReceiptSchema.parse(row.original)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <Link href={`/goods-receipts/${goodsReceipt.id}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Дэлгэрэнгүй</span>
          </DropdownMenuItem>
        </Link>
        <Link href={`/deliveries?search_term=${goodsReceipt.goodsIssueNumber}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Хүргэлтийн жагсаалт</span>
          </DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
