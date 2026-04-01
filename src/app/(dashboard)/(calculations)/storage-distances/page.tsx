"use client"

import StorageDistanceList from "@/modules/calculations/storage-distance/storage-distance-list/StorageDistanceList"
import { LinkedCreateButton } from "@/shared/buttons/linked-create-button"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

const StorageDistancesPage = () => {
  return (
    <Page>
      <PageContent>
        <PageCard
          title="Байршил хоорондын зайны мэдээлэл"
          description="Тээврийн тооцоо бодоход ашиглагдана."
          actions={[
            <LinkedCreateButton
              key={0}
              text="Шинэ байршил хоорондын зай бүртгэх"
              href="/storage-distances/create"
            />,
          ]}
        >
          <StorageDistanceList />
        </PageCard>
      </PageContent>
    </Page>
  )
}

export default StorageDistancesPage
