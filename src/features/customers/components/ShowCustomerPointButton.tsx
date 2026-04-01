import useCustomerById from "../hooks/useCustomerById"
import useRemoveCustomerPoint from "../hooks/useRemoveCustomerPoint"
import AddCustomerPointButton from "./AddCustomerPointButton"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/use-toast"
import { AlignJustify, ListX, Loader2, Trash2 } from "lucide-react"
import React, { useState } from "react"

interface IProps {
  customerId: string
  onCustomerPointRemoved: () => void
}

const ShowCustomerPointButton: React.FC<IProps> = ({ customerId, onCustomerPointRemoved }) => {
  const [open, setOpen] = useState<boolean>(false)
  const [isAdding, setIsAdding] = useState<boolean>(false)
  const { isDeleting, mutateAsync } = useRemoveCustomerPoint()
  const { data: customer, isLoading, error, refetch } = useCustomerById(customerId)
  const [pointId, setPointId] = useState<string>("")

  const handleSubmit = async () => {
    try {
      await mutateAsync({ id: customerId, pointId: pointId })

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onCustomerPointRemoved()
      refetch()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          {isAdding ? (
            <Loader2 className="h-5 w-5 animate-spin hover:text-orange-400" />
          ) : (
            <AlignJustify
              className="h-5 w-5 cursor-pointer hover:text-orange-400"
              onClick={() => setOpen(true)}
            />
          )}
        </DialogTrigger>
        <DialogContent className=" min-w-[400px] sm:min-w-[540px]">
          <DialogHeader>
            <div className="flex justify-between space-y-2 pt-2">
              <DialogTitle>Харилцагчийн тэмдэглэсэн цэгүүд</DialogTitle>
              <AddCustomerPointButton customerId={customer?.id} onCustomerPointAdded={() => refetch()} />
            </div>
          </DialogHeader>
          <Table>
            <TableHeader>
              <TableRow className="items-center ">
                <TableHead className="font-medium">Цэгийн нэр</TableHead>
                <TableHead className="font-medium">Цэгийн уртраг</TableHead>
                <TableHead className="font-medium">Цэгийн өргөрөг</TableHead>
                <TableHead className="text-end">Устгах</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* {customer?.points?.map((point, key) => (
                <TableRow key={key}>
                  <TableCell>{point.name}</TableCell>
                  <TableCell>{point.longitude}</TableCell>
                  <TableCell>{point.latitude}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-4 md:gap-6">
                      <AlertDialog>
                        <AlertDialogTrigger>
                          {(isDeleting && (
                            <Loader2 className="h-5 w-5 animate-spin hover:text-red-700" />
                          )) || (
                            <Trash2
                              className="h-5 w-5 hover:text-red-700"
                              onClick={() => setPointId(point.id)}
                            />
                          )}
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Та устгахдаа итгэлтэй байна уу?</AlertDialogTitle>
                            <AlertDialogDescription>
                              <b>{point.name}</b> нэртэй харилцагчийн цэгийг устгах гэж байна. Энэ үйлдлийг
                              буцаах боломжгүй тул сайтар нягтлана уу.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Үгүй</AlertDialogCancel>
                            <AlertDialogAction onClick={handleSubmit}>Устгах</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))} */}
            </TableBody>
          </Table>
          <DialogFooter className="sm:justify-end">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Хаах
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ShowCustomerPointButton
