import RemoveStorageDistanceButton from "../delete-storage-distance/delete-storage-distance-button"
import useGetStorageDistances from "./useGetStorageDistances"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit } from "lucide-react"
import Link from "next/link"
import React from "react"

const StorageDistanceList = () => {
  const { data: storageDistances, isLoading, error, refetch } = useGetStorageDistances()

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
          <TableHead>Шилжүүлэх байршлын код</TableHead>
          <TableHead>Шилжүүлсэх байршлын нэр</TableHead>
          <TableHead>Хүлээн авах байршлын код</TableHead>
          <TableHead>Хүлээн авах байршлын нэр</TableHead>
          <TableHead>Хоорондын зай</TableHead>
          <TableHead className="text-end">Үйлдэл</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {storageDistances.map((storageDistance) => (
          <TableRow key={storageDistance.id}>
            <TableCell key={storageDistance.id}>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storageDistance.fromStorageCode}</div>
              </div>
            </TableCell>
            <TableCell key={storageDistance.id}>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storageDistance.fromStorageName}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storageDistance.toStorageCode}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storageDistance.toStorageName}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{storageDistance.distance}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-4 md:gap-6">
                <Link href={`storage-distances/${storageDistance.id}`}>
                  <Edit className="h-5 w-5 cursor-pointer hover:text-orange-400" />
                </Link>
                <RemoveStorageDistanceButton
                  storageDistance={storageDistance}
                  onDeleted={() => refetch()}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default StorageDistanceList
