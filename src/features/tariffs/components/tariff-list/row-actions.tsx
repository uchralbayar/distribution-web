import useDeleteTariff from "../../hooks/useDeleteTariff"
import { TariffResponse } from "../../types/tariff-response"
import DeleteTariffDialog from "./delete-tariff-dialog"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/use-toast"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"
import { Edit, EyeIcon, Loader2, Trash2 } from "lucide-react"
import Link from "next/link"

interface IProps<TData> {
  row: Row<TData>
  onChanged: () => void
}

export function RowActions<TData>({ row, onChanged }: IProps<TData>) {
  const tariff = row.original as TariffResponse

  const { isDeleting, mutateAsync } = useDeleteTariff()

  async function handleDelete() {
    try {
      await mutateAsync(tariff.id)

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <Link href={`/tariffs/${tariff.id}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Дэлгэрэнгүй</span>
          </DropdownMenuItem>
        </Link>
        <Link href={`/tariffs/${tariff.id}/edit`}>
          <DropdownMenuItem>
            <Edit className="mr-2 h-5 w-5" />
            <span>Засах</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DeleteTariffDialog
          description={`${tariff.type.description}, ${tariff.saleType.description}, ${tariff.priority.description}, ${tariff.beginDate}, ${tariff.price}`}
          onAction={handleDelete}
        >
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} disabled={isDeleting}>
            {isDeleting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-5 w-5" />
            )}
            <span>Устгах</span>
          </DropdownMenuItem>
        </DeleteTariffDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
