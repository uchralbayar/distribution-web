import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { Loader2, Trash2 } from "lucide-react"
import React from "react"
import { useDeleteProductItem } from "./useDeleteProductItem"
import { ProductDetailResponse } from "../../product-detail-schema"
import { BarcodeResponse } from "../barcode-schema"
import DeleteProductItemDialog from "./delete-product-item-dialog"

interface IProps {
  product: ProductDetailResponse
  item: BarcodeResponse
  onItemDeleted: () => void
}

const DeleteProductItemButton: React.FC<IProps> = ({ product, item, onItemDeleted }) => {
  const { isDeleting, deleteAsync } = useDeleteProductItem(product.id, item?.id)

  const handleSubmit = async () => {
    try {
      await deleteAsync()

      toast({
        title: "Амжилттай",
        description: "Амжилттай устгалаа",
      })

      onItemDeleted()
    } catch (error) {
      ErrorToast(error)
    }
  }

  return (
    <>
      <DeleteProductItemDialog name={item?.name} onAction={handleSubmit}>
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin hover:text-danger" />
        ) : (
          <Trash2 className="h-4 w-4 cursor-pointer hover:text-danger" />
        )}
      </DeleteProductItemDialog>
    </>
  )
}

export default DeleteProductItemButton
