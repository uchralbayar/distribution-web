"use client"

import ErrorToast from "@/components/error-toast"
import { toast } from "@/components/ui/use-toast"
import { PointForm } from "@/features/infos/points/components/point-form/point-form"
import { PointFormData } from "@/features/infos/points/components/point-form/point-form-schema"
import { useCreatePoint } from "@/features/infos/points/hooks/useCreatePoint"
import { SaveButton } from "@/shared/buttons/save-button"
import { Page } from "@/shared/page"
import { PageAction } from "@/shared/page-action"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import { PageFooter } from "@/shared/page-footer"
import { PageHeader } from "@/shared/page-header"
import { useRouter } from "next/navigation"

interface IProps {
  params: { id: string }
}

const CreateCustomerPointPage = ({ params }: IProps) => {
  const { isCreating, createAsync } = useCreatePoint()
  const router = useRouter()

  async function handleSubmit(data: PointFormData) {
    try {
      await createAsync({
        ...data,
        longitude: Number(data.longitude),
        latitude: Number(data.latitude),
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

  return (
    <Page className="mx-auto max-w-[28rem]">
      <PageHeader title="Шинэ байршил үүсгэх" showBack>
        <PageAction>
          <SaveButton form="PointForm" isPending={isCreating} />
        </PageAction>
      </PageHeader>
      <PageContent>
        <PageCard
          title="Байршлын мэдээлэл"
          description="Энд шинэ байршлын мэдээлэл оруулна уу. Дуусаад хадгалах дээр дараарай."
        >
          <PointForm customerId={params.id} id="PointForm" isPending={isCreating} onSubmit={handleSubmit} />
        </PageCard>
      </PageContent>
      <PageFooter>
        <SaveButton form="PointForm" isPending={isCreating} />
      </PageFooter>
    </Page>
  )
}
export default CreateCustomerPointPage
