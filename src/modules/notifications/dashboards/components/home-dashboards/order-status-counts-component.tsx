import { OrderStatusCountsResponse } from "../../Types/OrderStatusCountsResponse"
import DashboardCountItem from "../dashboard-count-item"
import { FileTextIcon, FlagIcon, ShoppingCartIcon, TruckIcon, WarehouseIcon } from "lucide-react"

const OrderStatusCountsComponent = ({ data }: { data: OrderStatusCountsResponse }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <DashboardCountItem
        value={data?.newCount ?? 0}
        label="Шинэ захиалга"
        href={`/orders?begin_date=2025-01-01&end_date=2025-12-31&statuses=1`}
        icon={<FileTextIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={data?.warehouseAllocatedCount ?? 0}
        label="Агуулах хуваарилсан"
        href={`/orders?begin_date=2025-01-01&end_date=2025-12-31&statuses=2`}
        icon={<WarehouseIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={data?.preparingCount ?? 0}
        label="Бэлдэж буй"
        href={`/orders?begin_date=2025-01-01&end_date=2025-12-31&statuses=3`}
        icon={<ShoppingCartIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={data?.deliveringCount ?? 0}
        label="Хүргэгдэж буй"
        href={`/orders?begin_date=2025-01-01&end_date=2025-12-31&statuses=3`}
        icon={<TruckIcon className="h-4 w-4 text-muted-foreground" />}
      />
      <DashboardCountItem
        value={data?.completedCount ?? 0}
        label="Дууссан"
        href={`/orders?begin_date=2025-01-01&end_date=2025-12-31&statuses=4`}
        icon={<FlagIcon className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  )
}

export default OrderStatusCountsComponent
