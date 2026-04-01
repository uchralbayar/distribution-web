import { GoodsIssueSummaryResponse } from "../../data/contracts/GoodsIssueSummaryResponse"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { EyeIcon } from "lucide-react"
import Link from "next/link"

type Props = { entity: GoodsIssueSummaryResponse }

export function RowActions({ entity }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <Link href={`/goods-issues/${entity.id}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Дэлгэрэнгүй</span>
          </DropdownMenuItem>
        </Link>
        {entity.status.id > 2 && (
          <Link href={`/packages?search_term=${entity.number}`}>
            <DropdownMenuItem>
              <EyeIcon className="mr-2 h-5 w-5" />
              <span>Пакежийн жагсаалт</span>
            </DropdownMenuItem>
          </Link>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
