import { LookupFacet } from "@/components/lookup"
import { AimagAdapter } from "@/modules/masterdata/address/lookup/AimagAdapter"
import { BagAdapter } from "@/modules/masterdata/address/lookup/BagAdapter"
import { SoumAdapter } from "@/modules/masterdata/address/lookup/SoumAdapter"
import { CustomerAdapter } from "@/modules/masterdata/customers/lookup/CustomerAdapter"
import { DivisionAdapter } from "@/modules/masterdata/divisions/ui/lookup/DivisionAdapter"
import { DistributorAdapter } from "@/modules/masterdata/employees/lookup/DistributorAdapter"
import { DriverAdapter } from "@/modules/masterdata/employees/lookup/DriverAdapter"
import { EmployeeAdapter } from "@/modules/masterdata/employees/lookup/EmployeeAdapter"
import { GoodsPreparerAdapter } from "@/modules/masterdata/employees/lookup/GoodsPreparerAdapter"
import { StoremanAdapter } from "@/modules/masterdata/employees/lookup/StoremanAdapter"
import { ProductAdapter } from "@/modules/masterdata/products/lookup/ProductAdapter"
import { RegionAdapter } from "@/modules/masterdata/regions/lookup/RegionAdapter"
import { StorageAdapter } from "@/modules/masterdata/storages/lookup/StorageAdapter"
import React from "react"
import { ControllerRenderProps } from "react-hook-form/dist/types/controller"

interface IProps {
  title: string
  infoType: string
  field: ControllerRenderProps<any, string>
}

export const ParameterFormInfoFieldControl: React.FC<IProps> = ({ title, infoType, field }) => {
  switch (infoType) {
    case "Aimag":
      return (
        <LookupFacet
          title={title}
          adapter={AimagAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Bag":
      return (
        <LookupFacet
          title={title}
          adapter={BagAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Customer":
      return (
        <LookupFacet
          title={title}
          adapter={CustomerAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Distributor":
      return (
        <LookupFacet
          title={title}
          adapter={DistributorAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Division":
      return (
        <LookupFacet
          title={title}
          adapter={DivisionAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Driver":
      return (
        <LookupFacet
          title={title}
          adapter={DriverAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Employee":
      return (
        <LookupFacet
          title={title}
          adapter={EmployeeAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "GoodsPreparer":
      return (
        <LookupFacet
          title={title}
          adapter={GoodsPreparerAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Product":
      return (
        <LookupFacet
          title={title}
          adapter={ProductAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Region":
      return (
        <LookupFacet
          title={title}
          adapter={RegionAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Soum":
      return (
        <LookupFacet
          title={title}
          adapter={SoumAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Storage":
      return (
        <LookupFacet
          title={title}
          adapter={StorageAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Vendor":
      return (
        <LookupFacet
          title={title}
          adapter={DivisionAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    case "Storeman":
      return (
        <LookupFacet
          title={title}
          adapter={StoremanAdapter}
          {...field}
          multiple
          showChips={false}
          showSelectedText={false}
        />
      )
    default:
      return null
  }
}
