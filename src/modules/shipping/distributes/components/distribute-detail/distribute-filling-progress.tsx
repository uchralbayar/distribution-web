import { DistributeFillingProgressSkeleton } from "./distribute-filling-progress-skeleton"
import { ProgressBar } from "@/components/progress-bar"
import React from "react"

interface IProps {
  isLoading: boolean
  totalTonnage: number
  totalVolume: number
  totalRealTonnage: number
  totalRealVolume: number
  tonnage: number
  volume: number
}

export const DistributeFillingProgress: React.FC<IProps> = ({
  isLoading,
  totalTonnage,
  totalVolume,
  totalRealTonnage,
  totalRealVolume,
  tonnage,
  volume,
}) => {
  const item = (props: { caption: string; value: number; total: number; measure: string }) => (
    <div className="flex items-center justify-between gap-2">
      <span className="w-[170px] font-semibold">{props.caption}</span>
      <ProgressBar className="w-full" value={props.total == 0 ? 0 : (props.value * 100) / props.total} />
      <div className="w-[250px] text-right font-semibold">
        {props.value}
        <span className="text-gray-500">{` / ${props.total} (${props.measure})`}</span>
      </div>
    </div>
  )

  return (
    <div className="space-y-1 px-10 py-4">
      {isLoading ? (
        <DistributeFillingProgressSkeleton />
      ) : (
        <>
          {item({ caption: "Даац", value: tonnage, total: totalTonnage, measure: "тн" })}
          {item({ caption: "Эзлэхүүн", value: volume, total: totalVolume, measure: "м3" })}
          {item({ caption: "Бодит даац", value: totalRealTonnage, total: totalTonnage, measure: "тн" })}
          {item({ caption: "Бодит эзлэхүүн", value: totalRealVolume, total: totalVolume, measure: "м3" })}
        </>
      )}
    </div>
  )
}
