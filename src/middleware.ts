export { default } from "next-auth/middleware"

export const config = {
  matcher: [
    "/",
    "/reset-password",
    "/change-avatar",
    "/change-password",
    "/deliveries",
    "/distributes",
    "/goods-issues",
    "/goods-receipts",
    "/infos",
    "/integrations",
    "/orders",
    "/packages",
    "/refunds",
    "/settings",
    "/shipments",
    "/calculations",
    "/invoices",
    "/stock-transfers",
    "/tariffs",
    "/transport-orders",
    "/transport-prices",
  ],
}

// export const config = {
//   matcher: ['/((?!api|_next/image|favicon.ico|login).*)'],
//   runtime: "experimental-edge"
// }
