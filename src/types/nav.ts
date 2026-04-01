export interface NavItem {
  title: string
  href?: string
  sub?: boolean
  disabled?: boolean
  external?: boolean
  // icon?: keyof typeof Icons
  label?: string
  sidebarNavKey?: string
}

export interface NavItemWithChildren extends NavItem {
  items?: NavItemWithChildren[]
}

export interface MainNavItem extends NavItem {}

export interface SidebarNavItem extends NavItemWithChildren {}
