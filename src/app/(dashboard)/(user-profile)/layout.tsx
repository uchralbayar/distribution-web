import ProfileNav from "@/modules/users/user-profile/components/ProfileNav"

interface UserProfileLayoutProps {
  children: React.ReactNode
}

export default async function UserProfileLayout({ children }: UserProfileLayoutProps) {
  return (
    <div className="container my-5">
      <div className="flex flex-col gap-2 lg:flex-row lg:gap-10">
        <ProfileNav />
        {children}
      </div>
    </div>
  )
}
