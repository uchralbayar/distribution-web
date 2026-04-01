"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { queryClient } from "@/lib/react-query"
import { AllocatePackageList } from "@/modules/shipping/distributes/components/distribute-detail/allocate-package-list"
import AddPackagesButton from "@/modules/shipping/distributes/components/distribute-detail/allocate-package-list/add-packages/add-packages-button"
import CancelPackagesButton from "@/modules/shipping/distributes/components/distribute-detail/allocate-package-list/cancel-packages/cancel-packages-button"
import { DistributePackagesFilterForm } from "@/modules/shipping/distributes/components/distribute-detail/allocate-package-list/filters/distribute-packages-filter-form"
import {
  DistributePackagesFilterParams,
  DistributePackagesFilterSchema,
  getDistributePackagesFilterQuery,
} from "@/modules/shipping/distributes/components/distribute-detail/allocate-package-list/filters/distribute-packages-filter-schema"
import DeliveryList from "@/modules/shipping/distributes/components/distribute-detail/delivery-list"
import { DistributeFillingProgress } from "@/modules/shipping/distributes/components/distribute-detail/distribute-filling-progress"
import DistributeHeaderInfo from "@/modules/shipping/distributes/components/distribute-detail/distribute-header-info"
import { DistributeHeaderInfoSkeleton } from "@/modules/shipping/distributes/components/distribute-detail/distribute-header-info-skeleton"
import { DistributeHeaderButtons } from "@/modules/shipping/distributes/components/distribute-detail/header-buttons"
import PackageList from "@/modules/shipping/distributes/components/distribute-detail/package-list"
import ShipmentList from "@/modules/shipping/distributes/components/distribute-detail/shipment-list"
import { useGetDistributeById } from "@/modules/shipping/distributes/hooks/useGetDistributeById"
import { LinkedEditButton } from "@/shared/buttons/linked-edit-button"
import { Page } from "@/shared/page"
import { PageBack } from "@/shared/page-back"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageHeader } from "@/shared/page-header"
import { PageTitle } from "@/shared/page-title"
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

const DistributeDetailPage = () => {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const distributeId = params.id.toString()
  const { isLoading, error, data, refetch } = useGetDistributeById(distributeId)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  if (error) {
    throw new Error(error.message)
  }

  const parsedFilter = DistributePackagesFilterSchema.safeParse({
    beginDate: searchParams.get("begin_date") || undefined,
    endDate: searchParams.get("end_date") || undefined,
    searchTerm: searchParams.get("search_term") || undefined,
    from_storage_ids: searchParams.getAll("from_storage_ids")?.map((id) => id) || undefined,
    customer_ids: searchParams.getAll("customer_ids")?.map((id) => id) || undefined,
    region_ids: searchParams.getAll("region_ids")?.map((id) => id) || undefined,
    aimag_ids: searchParams.getAll("aimag_ids")?.map((id) => id) || undefined,
    soum_ids: searchParams.getAll("soum_ids")?.map((id) => id) || undefined,
    bag_ids: searchParams.getAll("bag_ids")?.map((id) => id) || undefined,
    order_types: searchParams.getAll("order_types")?.map((type) => Number(type)) || undefined,
    order_created_by_storage_ids:
      searchParams.getAll("order_created_by_storage_ids")?.map((id) => id) || undefined,
    is_night_delivery: searchParams.get("is_night_delivery") == "true" || undefined,
    statuses: searchParams.getAll("statuses")?.map((status) => Number(status)) || undefined,
    page: searchParams.get("page") || undefined,
    pageSize: searchParams.get("page_size") || undefined,
  })

  if (!parsedFilter.success) {
    throw new Error(parsedFilter.error.message)
  }

  const refetchThenPackages = () => {
    refetch()
    queryClient.invalidateQueries({ queryKey: ["get-distribute-packages", distributeId], exact: true })
  }

  const handleChange = (params: DistributePackagesFilterParams) => {
    var query = getDistributePackagesFilterQuery(params, "url")
    router.replace(`${pathname}?${query}`)
  }

  useEffect(() => {
    refetchThenPackages()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()])

  return (
    <Suspense>
      <Page>
        <PageHeader>
          <PageBack />
          <PageTitle>Түгээлтийн дэлгэрэнгүй мэдээлэл</PageTitle>
          <Badge variant={"outline"}>{data?.status.description ?? "Status"}</Badge>
        </PageHeader>
        <PageContent className="flex flex-col gap-4">
          <PageCard
            title="Ерөнхий мэдээлэл"
            description="Түгээлтийн ерөнхий мэдээлэл."
            actions={[
              data && <DistributeHeaderButtons key={1} distribute={data} onChange={refetch} />,
              data?.status.id == 0 && (
                <LinkedEditButton href={`/distributes/${distributeId}/edit`} key={2} />
              ),
            ]}
          >
            {isLoading ? <DistributeHeaderInfoSkeleton /> : <DistributeHeaderInfo data={data!} />}
          </PageCard>
          <Card>
            <DistributeFillingProgress
              isLoading={isLoading}
              totalTonnage={data?.transportTonnage ?? 0}
              totalVolume={data?.transportVolume ?? 0}
              totalRealTonnage={data?.totalRealTonnage ?? 0}
              totalRealVolume={data?.totalRealVolume ?? 0}
              tonnage={data?.totalTonnage ?? 0}
              volume={data?.totalVolume ?? 0}
            />
          </Card>
          <Tabs defaultValue="packages" className="space-y-2">
            <div className="flex flex-row items-center justify-between">
              <TabsList>
                <TabsTrigger value="packages">Пакеж ({data?.packages.length ?? 0})</TabsTrigger>
                <TabsTrigger value="shipments">Ачилт ({data?.shipments.length ?? 0})</TabsTrigger>
                <TabsTrigger value="deliveries">Хүргэлт ({data?.deliveries.length ?? 0})</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="packages">
              {data?.status.id == 0 ? (
                <PageCard
                  title="Пакежийн мэдээлэл"
                  description="Тухайн түгээлтэд хуваарилагдах пакежийн мэдээлэл."
                  actions={[
                    <CancelPackagesButton
                      key={0}
                      distributeId={data?.id!}
                      selectedIds={selectedIds}
                      onDataChanged={refetchThenPackages}
                    />,
                    <AddPackagesButton
                      key={1}
                      distributeId={data?.id!}
                      selectedIds={selectedIds}
                      onDataChanged={refetchThenPackages}
                    />,
                  ]}
                >
                  <AllocatePackageList
                    distributeId={data!.id}
                    params={parsedFilter.data}
                    filter={
                      <DistributePackagesFilterForm
                        key={0}
                        filterParams={parsedFilter.data}
                        onChange={handleChange}
                      />
                    }
                    setSelectedIds={(value) => setSelectedIds(value)}
                    onAddedOrRemoved={refetch}
                  />
                </PageCard>
              ) : (
                <PageCard
                  title="Пакежийн мэдээлэл"
                  description="Тухайн түгээлтэд хуваарилагдсан пакежийн мэдээлэл."
                >
                  <PackageList data={data?.packages ?? []} />
                </PageCard>
              )}
            </TabsContent>
            <TabsContent value="shipments">
              <PageCard
                title="Ачилтын мэдээлэл"
                description="Тухайн түгээлтэд хуваарилагдсан пакежийг ачих, ачилтын мэдээлэл."
              >
                <ShipmentList data={data?.shipments ?? []} />
              </PageCard>
            </TabsContent>
            <TabsContent value="deliveries">
              <PageCard
                title="Хүргэлтийн мэдээлэл"
                description="Тухайн түгээлтэд хуваарилагдсан пакежийг хүргэх, хүргэлтийн мэдээлэл."
              >
                <DeliveryList distribute={data!} onChanged={refetch} />
              </PageCard>
            </TabsContent>
          </Tabs>
        </PageContent>
      </Page>
    </Suspense>
  )
}
export default DistributeDetailPage
