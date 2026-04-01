import { ErrorType } from "@/types/error-type"

export const getErrorMessage = (errorJson?: string | null) => {
  if (!errorJson) {
    return ""
  }

  try {
    const error: ErrorType = JSON.parse(errorJson)

    if (error.ValidationFailures.length > 0) {
      const validationFailuresText = error.ValidationFailures.map((e) => e.ErrorMessage).join("; ")
      return `${error.Description} /${validationFailuresText}/`
    }

    return error.Description
  } catch (error) {
    return errorJson
  }
}
