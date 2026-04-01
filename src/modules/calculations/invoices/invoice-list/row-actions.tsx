import { InvoiceSchema } from "./invoice-schema"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

interface IProps<TData> {
  row: Row<TData>
  onChanged: () => void
}

export function RowActions<TData>({ row, onChanged }: IProps<TData>) {
  const invoice = InvoiceSchema.parse(row.original)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <Link href={`/invoices/${invoice.id}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Дэлгэрэнгүй</span>
          </DropdownMenuItem>
        </Link>
        <Link href={`/goods-issues?search_term=${invoice.number}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Бараа гаргалтын жагсаалт</span>
          </DropdownMenuItem>
        </Link>
        <Link href={`/packages?search_term=${invoice.number}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Пакежийн жагсаалт</span>
          </DropdownMenuItem>
        </Link>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
