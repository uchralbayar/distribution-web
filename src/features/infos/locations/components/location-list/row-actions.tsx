import { DeleteDialog } from "../../../common/dialogs/delete-dialog"
import { useDeleteLocation } from "../../hooks/useDeleteLocation"
import { LocationListResponse } from "../../types/location-list-response"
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
import { Edit, Loader2, Trash2 } from "lucide-react"
import Link from "next/link"

interface IProps {
  location: LocationListResponse
  onChanged: () => void
}

export function RowActions({ location, onChanged }: IProps) {
  const { isDeleting, deleteAsync } = useDeleteLocation(location.id)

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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[200px]">
        <Link href={`/infos/locations/${location.id}`}>
          <DropdownMenuItem>
            <Edit className="mr-2 h-5 w-5" />
            <span>Засах</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DeleteDialog text={location.objectName} onAction={handleDelete}>
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} disabled={isDeleting}>
            {isDeleting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-5 w-5" />
            )}
            <span>Устгах</span>
          </DropdownMenuItem>
        </DeleteDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
