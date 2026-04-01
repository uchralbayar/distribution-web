export type LineItemResponse = {
  id: string
  barcodeId: string
  productId: string
  productSku: string
  productName: string
  productProperty1: string | null
  quantity: number
  preparedQuantity: number
  preparedCommentType: {
    id: number
    name: string
    description: string
  } | null
  replacedBarcode: string | null
  fromByPrepared: boolean
}
