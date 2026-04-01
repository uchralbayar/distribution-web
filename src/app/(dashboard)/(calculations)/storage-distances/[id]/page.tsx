"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import StorageDistanceForm from "@/modules/calculations/storage-distance/storage-distance-forms/storage-distance-form"
import { StorageDistanceFormData } from "@/modules/calculations/storage-distance/storage-distance-forms/storage-distance-form-schema"
import StorageDistanceFormSkeleton from "@/modules/calculations/storage-distance/storage-distance-forms/storage-distance-form-skeleton"
import { useGetStorageDistanceById } from "@/modules/calculations/storage-distance/storage-distance-list/useGetStorageDistanceById"
import { useUpdateStorageDistance } from "@/modules/calculations/storage-distance/update-storage-distance/useUpdateOrder"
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

const EditStorageDistancePage = ({ params }: IProps) => {
  const { isLoading, error, data, refetch } = useGetStorageDistanceById(params.id)
  const { isUpdating, updateAsync } = useUpdateStorageDistance(params.id)
  const router = useRouter()

  async function handleSubmit(data: StorageDistanceFormData) {
    try {
      await updateAsync(data)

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
      <PageHeader title="Байршил хоорондын зай засварлах" showBack>
        <PageAction>
          <DiscardButton onClick={refetch} disabled={isUpdating || isLoading} />
          <SaveButton form="StorageDistanceForm" isPending={isUpdating} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Байршил хоорондын зайын мэдээлэл"
        description="Энд тухайн салбарын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дарна уу."
      >
        {isLoading ? (
          <StorageDistanceFormSkeleton />
        ) : (
          <StorageDistanceForm
            data={{
              fromStorageId: data?.fromStorageId!,
              toStorageId: data?.toStorageId!,
              distance: data?.distance!,
            }}
            isPending={isUpdating}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isUpdating} />
        <SaveButton form="StorageDistanceForm" isPending={isUpdating} />
      </PageFooter>
    </Page>
  )
}

export default EditStorageDistancePage
