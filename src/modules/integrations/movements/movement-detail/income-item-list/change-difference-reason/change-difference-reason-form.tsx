import { IncomeItemResponse } from "../income-item-schema"
import {
  ChangeDifferenceReasonFormSchema,
  ChangeDifferenceReasonRequest,
} from "./change-difference-reason-form-schema"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import ConstantSelect from "@/features/constants/components/ConstantSelect"
import { zodResolver } from "@hookform/resolvers/zod"
import React from "react"
import { useForm } from "react-hook-form"

interface IProps {
  isPending: boolean
  incomeItem: IncomeItemResponse
  onSubmit: (request: ChangeDifferenceReasonRequest) => void
}

export const ChangeDifferenceReasonForm: React.FC<IProps> = ({ isPending, incomeItem, onSubmit }) => {
  const form = useForm<ChangeDifferenceReasonRequest>({
    resolver: zodResolver(ChangeDifferenceReasonFormSchema),
    defaultValues: {
      differenceReasonType: incomeItem.differenceReasonType!.id.toString(),
    },
  })

  return (
    <Form {...form}>
      <form id="ChangeDifferenceReasonForm" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="differenceReasonType"
          disabled={isPending}
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Зөрүү шалтгаан</FormLabel>
              <FormControl>
                <ConstantSelect {...field} type="difference-reason-types" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
