import { useGetStoremans } from "../../hooks/useGetStoremans"
import { StoremanListResponse } from "../../types/storeman-list-response"
import UpdateStoremanButton from "../update-storeman-button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

interface IProps {
  data: StoremanListResponse[]
  error: any
  isLoading: boolean
  onChanged: () => void
}

export const StoremanList: React.FC<IProps> = ({ isLoading, error, data, onChanged }) => {
  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Код</TableHead>
          <TableHead>Овог</TableHead>
          <TableHead>Нэр</TableHead>
          <TableHead>Утас</TableHead>
          <TableHead>Салбар</TableHead>
          <TableHead>Байршил</TableHead>
          <TableHead className="text-end">Үйлдэл</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((storeman) => (
          <TableRow key={storeman.id}>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storeman.code}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storeman.lastName}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storeman.firstName}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div>{storeman.phones.join(", ")}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">
                  {storeman.divisionId ? `${storeman.divisionCode} - ${storeman.divisionName}` : ""}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">
                  {storeman.storageId ? `${storeman.storageCode} - ${storeman.storageName}` : ""}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-4 md:gap-6">
                <UpdateStoremanButton storeman={storeman} onChanged={() => onChanged()} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
