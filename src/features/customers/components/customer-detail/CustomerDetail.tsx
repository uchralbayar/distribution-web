"use client"

import { ICustomerResponse } from "../../types/Responses/customer-response"
import CustomerHeader from "./CustomerHeader"
import { CustomerHeaderInfoSkeleton } from "./customer-header-info-skeleton"
import CustomerBranchTable from "./data-table"
import AddCustomerBranchButton from "./detail-buttons/AddCustomerBranchButton"
import { PageCard } from "@/shared/page-card"
import { PageContent } from "@/shared/page-content"
import React from "react"

interface IProps {
  customer?: ICustomerResponse
  isLoading: boolean
  error: any
  onChanged: () => void
}

const CustomerDetail: React.FC<IProps> = ({ customer, isLoading, error, onChanged }) => {
  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-p-3">
      <PageContent className="flex flex-col gap-4">
        <PageCard title="Ерөнхий мэдээлэл" description="Харилцагчийн ерөнхий мэдээлэл.">
          {isLoading ? <CustomerHeaderInfoSkeleton /> : <CustomerHeader data={customer!} />}
        </PageCard>
        <PageCard
          className="pt-2"
          title="Хаягын мэдээлэл"
          description="Тухайн харилцагчид хуваарилагдсан хаягын мэдээлэл."
          actions={<AddCustomerBranchButton customerId={customer!.id} onAddressCreated={onChanged} />}
        >
          <CustomerBranchTable
            customerId={customer!.id}
            data={customer!.branches}
            onBranchUpdated={onChanged}
          />
        </PageCard>
      </PageContent>
    </div>
  )
}

export default CustomerDetail
