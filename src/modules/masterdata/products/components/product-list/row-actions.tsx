import { useDeleteProduct } from "../../hooks/useDeleteProduct"
import { useIntegrateProductById } from "../../hooks/useIntegrateProductById"
import { ProductSummaryResponse } from "../../types/ProductSummaryResponse"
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
import { DeleteDialog } from "@/shared/dialogs/delete-dialog"
import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Edit, EyeIcon, Loader2, RefreshCw, Trash2 } from "lucide-react"
import Link from "next/link"

interface IProps {
  product: ProductSummaryResponse
  onChanged: () => void
}

export function RowActions({ product, onChanged }: IProps) {
  const { mutateAsync } = useIntegrateProductById(product.id)

  const { isPending: isDeleting, mutateAsync: deleteAsync } = useDeleteProduct(product.id)

  async function handleDelete() {
    try {
      await deleteAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onChanged()
    } catch (error) {
      ErrorToast(error)
    }
  }

  async function onIntegrateById() {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Интеграци амжилттай хийлээ.",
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
      <DropdownMenuContent align="end" className="w-[210px]">
        <Link href={`/infos/products/${product.id}`}>
          <DropdownMenuItem>
            <EyeIcon className="mr-2 h-5 w-5" />
            <span>Дэлгэрэнгүй</span>
          </DropdownMenuItem>
        </Link>
        <Link href={`/infos/products/${product.id}/edit`}>
          <DropdownMenuItem>
            <Edit className="mr-2 h-5 w-5" />
            <span>Засах</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DeleteDialog highlight={product.sku} onAction={handleDelete}>
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            {isDeleting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-5 w-5" />
            )}
            <span>Устгах</span>
          </DropdownMenuItem>
        </DeleteDialog>
        <DropdownMenuItem onClick={onIntegrateById}>
          <RefreshCw className="mr-2 h-4 w-4" />
          <span>Дахин интеграци хийх</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
