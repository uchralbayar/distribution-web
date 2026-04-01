export type ErrorType = {
  Code: string
  Description: string
  Type: string
  ValidationFailures: ValidationFailureType[]
}

export type ValidationFailureType = {
  PropertyName: string
  ErrorMessage: string
}
