import AddOrderItemSheet from "./add-product-item-sheet"
import { useAddProductItem } from "./useAddProductItem"
import ErrorToast from "@/components/error-toast"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Plus } from "lucide-react"
import React, { useState } from "react"
import { AddProductItemRequest } from "./add-product-item-form-schema"
import AddProductItemSheet from "./add-product-item-sheet"
import { ProductDetailResponse } from "../../product-detail-schema"

interface IProps {
  product: ProductDetailResponse
  onItemAdded: () => void
}

const AddOrderItemButton: React.FC<IProps> = ({ product, onItemAdded }) => {
  const [open, setOpen] = useState<boolean>(false)
  const { isPending, mutateAsync } = useAddProductItem(product?.id)

  async function onSubmit(request: AddProductItemRequest) {
    try {
      await mutateAsync(request)

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      onItemAdded()
      setOpen(false)
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        onClick={() => setOpen(true)}
        disabled={isPending}
        className="hover:text-primary"
      >
        {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Plus className="mr-2 h-5 w-5" />}
        <span>Баркод нэмэх</span>
      </Button>
      <AddProductItemSheet open={open} isPending={isPending} setOpen={setOpen} onSubmit={onSubmit} />
    </>
  )
}

export default AddOrderItemButton
