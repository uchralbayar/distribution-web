import { CheckCircle, Circle } from "lucide-react"
import React from "react"

interface IProps {
  value: string
}

const PasswordValidationViewer: React.FC<IProps> = ({ value }) => {
  const lower = new RegExp("(?=.*[a-zа-я])")
  const upper = new RegExp("(?=.*[A-ZА-Я])")
  const number = new RegExp("(?=.*[0-9])")
  const special = new RegExp("(?=.*[!@#$%^&*+-])")
  const length = new RegExp("(?=.{8,})")

  const hasLower = lower.test(value)
  const hasUpper = upper.test(value)
  const hasNumber = number.test(value)
  const hasSpecial = special.test(value)
  const hasLength = length.test(value)

  return (
    <div className="italic">
      <div className="flex items-center gap-4">
        {hasLower && <CheckCircle className="h-4 w-4" />}
        {!hasLower && <Circle className="h-4 w-4" />}
        <p>Дор хаяж нэг жижиг үсэг</p>
      </div>

      <div className="flex items-center gap-4">
        {hasUpper && <CheckCircle className="h-4 w-4" />}
        {!hasUpper && <Circle className="h-4 w-4" />}
        <p>Дор хаяж нэг том үсэг</p>
      </div>

      <div className="flex items-center gap-4">
        {hasNumber && <CheckCircle className="h-4 w-4" />}
        {!hasNumber && <Circle className="h-4 w-4" />}
        <p>Дор хаяж нэг тоо</p>
      </div>

      <div className="flex items-center gap-4">
        {hasSpecial && <CheckCircle className="h-4 w-4" />}
        {!hasSpecial && <Circle className="h-4 w-4" />}
        <p>Дор хаяж нэг тусгай тэмдэгт</p>
      </div>

      <div className="flex items-center gap-4">
        {hasLength && <CheckCircle className="h-4 w-4" />}
        {!hasLength && <Circle className="h-4 w-4" />}
        <p>Дор хаяж 8 тэмдэгт</p>
      </div>
    </div>
  )
}

export default PasswordValidationViewer
