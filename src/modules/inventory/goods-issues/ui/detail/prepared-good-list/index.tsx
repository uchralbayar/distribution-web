import { GoodsIssueResponse } from "../../../data/contracts/GoodsIssueResponse"
import { PreparedGoodItemList } from "./prepared-good-item-list"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import React from "react"

type Props = {
  goodsIssue: GoodsIssueResponse
}

export function PreparedGoodList({ goodsIssue }: Props) {
  return (
    <Accordion type="single" collapsible>
      {goodsIssue.preparedGoods.map((preparedGood, index) => (
        <AccordionItem value={preparedGood.id} key={index}>
          <AccordionTrigger>
            <div className="flex gap-36 px-20">
              <div className="space-x-8">
                <span className="font-semibold">Бэлтгэсэн хэрэглэгч: </span>
                <span>{preparedGood.createdBy}</span>
              </div>
              <div className="space-x-8">
                <span className="font-semibold">Бэлтгэсэн огноо: </span>
                <span>{preparedGood.createdOn}</span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <PreparedGoodItemList prepadedGood={preparedGood} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
