"use client"

import useGetRegions from "../hooks/useGetRegions"
import DeleteRegionButton from "./DeleteRegionButton"
import EditRegionButton from "./EditRegionButton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import React from "react"

const RegionList = () => {
  const { data: regions, isLoading, error, refetch } = useGetRegions()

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
          <TableHead>Нэр</TableHead>
          <TableHead className="text-end">Үйлдэл</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {regions.map((region) => (
          <TableRow key={region.id}>
            <TableCell>
              <div className="font-normal text-gray-500">{region.code}</div>
            </TableCell>
            <TableCell>
              <div className="font-normal text-gray-500">{region.name}</div>
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-4 md:gap-6">
                <EditRegionButton regionId={region.id} onRegionUpdated={() => refetch()} />
                <DeleteRegionButton
                  regionId={region.id}
                  regionDescription={`${region.name}`}
                  onRegionDeleted={() => refetch()}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default RegionList
