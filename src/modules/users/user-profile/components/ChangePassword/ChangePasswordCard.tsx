"use client"

import ChangePasswordForm from "./ChangePasswordForm"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import React, { useState } from "react"

const ChangePasswordCard = () => {
  const [isChanging, setIsChanging] = useState<boolean>(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Нууц үг солих</CardTitle>
        <CardDescription>
          Энд нууц үгээ солино уу. Дуусаад хадгалах дээр дарна уу.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <ChangePasswordForm onChanging={(value) => setIsChanging(value)} />
      </CardContent>
      <CardFooter>
        <Button
          type="submit"
          form="ChangePasswordForm"
          className="w-full md:w-auto"
          disabled={isChanging}
        >
          {isChanging && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Хадгалах
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ChangePasswordCard
