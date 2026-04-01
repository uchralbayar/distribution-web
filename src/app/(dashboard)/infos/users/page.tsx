"use client"

import InfoBreadcrumb from "../breadcrumb"
import { useFilterState } from "@/hooks/useFilterState"
import { useGetUsers } from "@/modules/users/users/data/use-cases/queries/useGetUsers"
import { UserConstants } from "@/modules/users/users/ui/constants"
import { CreateUserButton } from "@/modules/users/users/ui/dialogs/triggers/create-user-button"
import { UserList } from "@/modules/users/users/ui/list"
import { UserFilterParams } from "@/modules/users/users/ui/list/filters/schema"
import { fromUrl, toUrl } from "@/modules/users/users/ui/list/filters/utils"
import { Page } from "@/shared/page"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"

export default function UsersPage() {
  const { params, setQuery } = useFilterState<UserFilterParams>(fromUrl, toUrl)
  const { isLoading, error, data } = useGetUsers(params)
  return (
    <>
      <InfoBreadcrumb currentTitle={UserConstants.texts.list.breadcrumb} />
      <Page>
        <PageContent>
          <PageCard
            title={UserConstants.texts.list.title}
            description={UserConstants.texts.list.description}
            actions={CreateUserButton({})}
          >
            <UserList
              filterParams={params}
              onFilterParamsChange={setQuery}
              data={data}
              isLoading={isLoading}
              error={error}
            />
          </PageCard>
        </PageContent>
      </Page>
    </>
  )
}
