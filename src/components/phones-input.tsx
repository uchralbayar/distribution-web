import React, { useState } from "react"
import { TagsInput } from "react-tag-input-component"

type Props = {
  value?: string[]
  onChange?: (tags: string[]) => void
}

function PhonesInputInner({ value, onChange }: Props, ref: React.Ref<HTMLInputElement>) {
  const [selected, setSelected] = useState<string[]>(value ?? [])

  const handleInputChange = (e: React.KeyboardEvent<HTMLInputElement>) => {
    let value = e.currentTarget.value.replace(/\D/g, "")

    if (/[a-zA-Z\u0400-\u04FF]/.test(e.currentTarget.value)) {
      value = ""
      e.currentTarget.value = ""
      return
    }

    if (value.length > 8) {
      value = ""
      e.currentTarget.value = ""
    } else {
      if (value.length == 8) {
        const newTags = [...selected]
        let remainingValue = value

        while (remainingValue.length >= 8) {
          const tag = remainingValue.slice(0, 8)
          newTags.push(tag)
          remainingValue = remainingValue.slice(8)
        }

        setSelected(newTags)
        onChange?.(newTags)
      }
    }
  }

  return (
    <TagsInput
      value={selected}
      onChange={onChange}
      placeHolder="Утасны дугаар оруулна уу"
      onKeyUp={(e) => {
        handleInputChange(e)
        if (e.currentTarget.value.length == 8) {
          e.currentTarget.value = ""
        }
      }}
    />
  )
}

export const PhonesInput = React.forwardRef<HTMLInputElement, Props>(PhonesInputInner)
PhonesInput.displayName = "PhonesInput"
