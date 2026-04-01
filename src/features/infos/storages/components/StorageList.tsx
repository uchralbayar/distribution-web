"use client"

import useGetStorages from "../hooks/useStorages"
import DeleteStorageButton from "./DeleteStorageButton"
import EditStorageButton from "./EditStorageButton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

const StorageList = () => {
  const { data, isLoading, error, refetch } = useGetStorages()

  if (error) {
    return <div>Error message: {error.message}</div>
  }

  if (isLoading) {
    return <div>Loading...</div>
  }

  const statusColor = (isActive: boolean) => {
    return isActive
      ? "text-green-600 border-green-600 bg-green-100 dark:text-green-400 dark:border-green-400 dark:bg-green-900"
      : "text-gray-600 border-gray-600 bg-gray-100 dark:text-gray-400 dark:border-gray-400 dark:bg-gray-900"
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Код</TableHead>
          <TableHead>Нэр</TableHead>
          <TableHead>Салбарын нэр</TableHead>
          <TableHead>Үзүүлэлт1</TableHead>
          <TableHead>Үзүүлэлт2</TableHead>
          <TableHead>Үзүүлэлт3</TableHead>
          <TableHead>Идэвхитэй эсэх</TableHead>
          <TableHead>Хөдөлгөөний захиалга бэлтгэхгүй</TableHead>
          <TableHead className="text-end">Үйлдэл</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((storage) => (
          <TableRow key={storage.id}>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storage.code}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storage.name}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storage.divisionName}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">
                  <div
                    className={` ${statusColor(
                      storage.resource1 == "1"
                    )} w-10 rounded border p-1 text-center text-xs`}
                  >
                    {storage.resource1 == "1" ? "Тийм" : "Үгүй"}
                  </div>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storage.resource2}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storage.resource3}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div
                  className={` ${statusColor(
                    storage.isActive == true
                  )} w-10 rounded border p-1 text-center text-xs`}
                >
                  {storage.isActive ? "Тийм" : "Үгүй"}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">
                  {storage.cannotBeUsedAsMovementSource ? "Тийм" : "Үгүй"}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-4 md:gap-6">
                <EditStorageButton storageId={storage.id} onStorageUpdated={() => refetch()} />
                <DeleteStorageButton onStorageDeleted={() => refetch()} storage={storage} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default StorageList
