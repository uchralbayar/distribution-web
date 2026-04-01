import errorHandle from "./error-handle"
import { UserListResponse } from "@/features/infos/users/types/user-list-response"
import axios from "axios"
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          const { data } = await axios.post(
            `${process.env.NEXTAUTH_API_BASE_URL}/auth/login`,
            credentials,
            { headers: { "Content-Type": "application/json" } }
          )
          return data
        } catch (error) {
          errorHandle(error)
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user }
    },
    async session({ session, token }) {
      session.user = token.user as UserListResponse
      session.accesstoken = token.token as string
      return session
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
}
