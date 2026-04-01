import { toast } from "@/components/ui/use-toast"
import { ApiError } from "@/types/api-error"

export default function ErrorToast(error: any, fields?: string[]) {
  const data = error.response?.data as ApiError

  const getValidationErrors = (errors: any) => {
    if (!fields) {
      return undefined
    }

    return (
      <p className="grid grid-cols-1">
        {fields.map(
          (field) =>
            errors[field] &&
            (errors[field] as string[]).map((description, i) => <span key={i}>{description}</span>)
        )}
      </p>
    )
  }

  if (data) {
    if (data.errors) {
      return toast({
        title: data.detail,
        description: getValidationErrors(data.errors),
        variant: "destructive",
      })
    }

    return toast({
      title: `Алдаа (${error.response.status})`,
      description: data.detail,
      variant: "destructive",
    })
  }

  return toast({
    title: "Алдаа",
    description: error.message,
    variant: "destructive",
  })
}
