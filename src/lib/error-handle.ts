interface IError {
  type: string
  title: string
  status: number
  detail: string
  errors: any
}

export default function errorHandle(error: any): Error {
  const data = error.response?.data as IError
  if (data) {
    throw new Error(data.detail)
  }
  throw new Error(error.message)
}
