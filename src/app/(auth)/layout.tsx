import "@/styles/globals.css"
import AuthHeader from "@/components/auth-header"

interface AuthLayoutProps {
  children: React.ReactNode
}

export default async function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <>
      <div className="relative flex min-h-screen flex-col">
        <AuthHeader />
        <div className="flex flex-1 items-center justify-center">{children}</div>
      </div>
    </>
  )
}
