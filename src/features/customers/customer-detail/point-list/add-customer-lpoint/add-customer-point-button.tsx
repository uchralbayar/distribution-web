import { Button } from "@/components/ui/button"
import { Loader2, Plus } from "lucide-react"
import Link from "next/link"
import React from "react"

interface IProps {
  customerId: string
  isLoading: boolean
}

const AddCustomerPointButton: React.FC<IProps> = ({ customerId, isLoading }) => {
  return (
    <Link href={`/infos/customers/${customerId}/points/create`}>
      <Button variant="ghost" disabled={isLoading} className="hover:text-primary">
        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Plus className="mr-2 h-5 w-5" />}
        <span>Харилцагчийн байршил нэмэх</span>
      </Button>
    </Link>
  )
}

export default AddCustomerPointButton
