"use client"

import ChangeAvatarForm from "./ChangeAvatarForm"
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

const ChangeAvatarCard = () => {
  const [isChanging, setIsChanging] = useState<boolean>(false)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Миний бүртгэл</CardTitle>
        <CardDescription>
          Энд бүртгэлээ тохируулна уу. Дуусаад хадгалах дээр дарна уу.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChangeAvatarForm onChanging={(value) => setIsChanging(value)} />
      </CardContent>
      <CardFooter>
        <Button
          type="submit"
          form="ChangeAvatarForm"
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

export default ChangeAvatarCard
