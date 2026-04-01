const baseUrl = "/orders"

export const OrdersRoutes = {
  get: (query?: string) => baseUrl + (query ? `?${query}` : ""),
  getExport: (query?: string) => `${baseUrl}/export` + (query ? `?${query}` : ""),
  getById: (id: string) => `${baseUrl}/${id}`,
  createAddress: `${baseUrl}/address`,
  createChannel: `${baseUrl}/channel`,
  createMovement: `${baseUrl}/movement`,
  updateAddress: (id: string) => `${baseUrl}/address/${id}`,
  updateChannel: (id: string) => `${baseUrl}/channel/${id}`,
  updateMovement: (id: string) => `${baseUrl}/movement/${id}`,
  delete: (id: string) => `${baseUrl}/${id}/delete`,
  restore: (id: string) => `${baseUrl}/${id}/restore`,
  getByItemId: (id: string, itemId: string) => `${baseUrl}/${id}/line-items/${itemId}`,
  // getAllocatePackages: (orderId: string, query?: string) =>
  //   `${baseUrl}/${orderId}/allocate-packages` + (query ? `?${query}` : ""),
  addItemsFromFile: (id: string) => `${baseUrl}/${id}/line-items/file`,
  clearItems: (id: string) => `${baseUrl}/${id}/line-items`,
  addItem: (id: string) => `${baseUrl}/${id}/line-items`,
  editItem: (id: string, itemId: string) => `${baseUrl}/${id}/line-items/${itemId}`,
  removeItem: (id: string, itemId: string) => `${baseUrl}/${id}/line-items/${itemId}`,
  changeWarehouse: (id: string, itemId: string) =>
    `${baseUrl}/${id}/line-items/${itemId}/allocate-warehouse`,
  changeWarehouseToSelectedItems: (id: string) => `${baseUrl}/${id}/allocate-warehouse`,
  toWarehouseAllocated: (id: string) => `${baseUrl}/${id}/to-warehouse-allocated`,
  cancelWarehouseAllocated: (id: string) => `${baseUrl}/${id}/cancel-warehouse-allocated`,
  getStatusesReport: (query?: string) => `${baseUrl}/order-report${query ? `?${query}` : ""}`,
  cancel: (id: string) => `${baseUrl}/${id}/cancel`,
  undoCancel: (id: string) => `${baseUrl}/${id}/undo-cancel`,
}
