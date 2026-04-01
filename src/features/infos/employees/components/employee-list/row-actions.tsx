import { DeleteDialog } from "../../../common/dialogs/delete-dialog"
import { useDeleteEmployee } from "../../hooks/useDeleteEmployee"
import { useRestoreEmployee } from "../../hooks/useRestoreEmployee"
import { EmployeeListResponse } from "../../types/employee-list-response"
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
import { Edit, Loader2, RefreshCw, Trash2 } from "lucide-react"
import Link from "next/link"

interface IProps {
  employee: EmployeeListResponse
  onChanged: () => void
}

export function RowActions({ employee, onChanged }: IProps) {
  const { isDeleting, deleteAsync } = useDeleteEmployee(employee.id)
  const { isPending, mutateAsync } = useRestoreEmployee(employee.id)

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

  const handleRestore = async () => {
    try {
      await mutateAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай сэргээгдлээ",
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
        <Link href={`/infos/employees/${employee.id}`}>
          <DropdownMenuItem disabled={employee.isDeleted}>
            <Edit className="mr-2 h-5 w-5" />
            <span>Засах</span>
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DeleteDialog text={employee.code} onAction={handleDelete}>
          <DropdownMenuItem
            onSelect={(e) => e.preventDefault()}
            disabled={isDeleting || employee.isDeleted}
          >
            {isDeleting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-5 w-5" />
            )}
            <span>Устгах</span>
          </DropdownMenuItem>
        </DeleteDialog>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={!employee.isDeleted || isPending} onClick={handleRestore}>
          <RefreshCw className="mr-2 h-5 w-5" />
          <span>Сэргээх</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
