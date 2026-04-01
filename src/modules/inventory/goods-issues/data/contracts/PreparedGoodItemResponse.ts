export type PreparedGoodItemResponse = {
  id: string
  barcodeId: string
  productId: string
  productSku: string
  productName: string
  productProperty1: string | null
  quantity: number
  commentType: {
    id: number
    name: string
    description: string
  } | null
  replacedBarcode: string | null
  replacedQuantity: number
}
