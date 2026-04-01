"use client"

import RemoveDivisionButton from "../delete-division/delete-division-button"
import useGetDivisions from "./useGetDivisions"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit } from "lucide-react"
import Link from "next/link"
import React from "react"

const DivisionList = () => {
  const { data: divisions, isLoading, error, refetch } = useGetDivisions()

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
          <TableHead className="w-16">Код</TableHead>
          <TableHead className="w-36">Нэр</TableHead>
          <TableHead className="w-36">Компанийн нэр</TableHead>
          <TableHead className="w-80">Харилцагчийн Нэр</TableHead>
          <TableHead>Агуулах эсэх</TableHead>
          <TableHead>Үзүүлэлт1</TableHead>
          <TableHead>Үзүүлэлт2</TableHead>
          <TableHead className="text-end">Үйлдэл</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {divisions.map((division) => (
          <TableRow key={division.id}>
            <TableCell key={division.id}>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{division.code}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="max-w-[200px] truncate font-normal text-gray-500">{division.name}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="max-w-[200px] truncate font-normal text-gray-500">
                  {division.companyName}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="max-w-[320px] truncate font-normal text-gray-500">
                  {division.customerName}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div
                  className={` ${statusColor(
                    division.isWarehouse
                  )} w-10 rounded border p-1 text-center text-xs`}
                >
                  {division.isWarehouse ? "Тийм" : "Үгүй"}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div
                  className={` ${statusColor(
                    division.resource1 == "1"
                  )} w-10 rounded border p-1 text-center text-xs`}
                >
                  {division.resource1 == "1" ? "Тийм" : "Үгүй"}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center whitespace-nowrap">
                <div className="font-normal text-gray-500">{division.resource2}</div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-4 md:gap-6">
                <Link href={`divisions/${division.id}`}>
                  <Edit className="h-5 w-5 cursor-pointer hover:text-orange-400" />
                </Link>
                <RemoveDivisionButton division={division} onDeleted={() => refetch()} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default DivisionList
