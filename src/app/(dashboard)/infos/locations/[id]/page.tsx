"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { LocationForm } from "@/features/infos/locations/components/location-form/location-form"
import { LocationFormData } from "@/features/infos/locations/components/location-form/location-form-schema"
import LocationFormSkeleton from "@/features/infos/locations/components/location-form/location-form-skeleton"
import { useGetLocationById } from "@/features/infos/locations/hooks/useGetLocationById"
import { useUpdateLocation } from "@/features/infos/locations/hooks/useUpdateLocation"
import { DiscardButton } from "@/shared/buttons/discard-button"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string }
}

const EditLocationPage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetLocationById(params.id)
  const { isUpdating, updateAsync } = useUpdateLocation(params.id)
  const router = useRouter()

  async function handleSubmit(data: LocationFormData) {
    try {
      await updateAsync({
        address: data.address,
        latitude: data.latitude,
        longitude: data.longitude,
        regionId: data.regionId,
      })

      toast({
        title: "Амжилттай",
        description: "Амжилттай хадгаллаа",
      })

      router.back()
    } catch (error) {
      ErrorToast(error)
    }
  }

  if (error) {
    throw new Error(error.message)
  }

  return (
    <Page className="mx-auto max-w-[30rem]">
      <PageHeader title="Байршил засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="LocationForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Байршлын мэдээлэл"
        description="Энд Байршлын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <LocationFormSkeleton />
        ) : (
          <LocationForm
            id="LocationForm"
            defaultValues={{
              regionId: data?.regionId!,
              objectType: data?.objectType!,
              customerId: data?.objectId!,
              pointId: data?.objectId!,
              address: data?.address!,
              latitude: data?.latitude!,
              longitude: data?.longitude!,
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="LocationForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditLocationPage
