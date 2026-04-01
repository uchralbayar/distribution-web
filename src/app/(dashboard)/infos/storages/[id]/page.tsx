"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { StorageForm } from "@/modules/masterdata/storages/components/storage-form"
import { StorageFormData } from "@/modules/masterdata/storages/components/storage-form/schema"
import StorageFormSkeleton from "@/modules/masterdata/storages/components/storage-form/skeleton"
import { useGetStorageById } from "@/modules/masterdata/storages/hooks/useGetStorageById"
import { useUpdateStorage } from "@/modules/masterdata/storages/hooks/useUpdateStorage"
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

export default function EditStoragePage({ params }: IProps) {
  const { isLoading, error, data, refetch } = useGetStorageById(params.id)
  const { isPending, mutateAsync } = useUpdateStorage(params.id)
  const router = useRouter()

  async function handleSubmit(data: StorageFormData) {
    try {
      await mutateAsync(data)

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
          <DiscardButton onClick={refetch} disabled={isPending || isLoading} />
          <SaveButton form="StorageForm" isPending={isPending} disabled={isLoading} />
        </PageAction>
      </PageHeader>
      <PageCard
        title="Байршлын мэдээлэл"
        description="Энд байршлын мэдээлэлд өөрчлөлт оруулна уу. Дуусаад хадгалах дээр дараарай."
      >
        {isLoading ? (
          <StorageFormSkeleton />
        ) : (
          <StorageForm
            id="StorageForm"
            defaultValues={data}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )}
      </PageCard>
      <PageFooter>
        <DiscardButton onClick={refetch} disabled={isPending} />
        <SaveButton form="StorageForm" isPending={isPending} />
      </PageFooter>
    </Page>
  )
}
