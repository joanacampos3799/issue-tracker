import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { Prisma8Adapter } from "@/src/prisma/Prisma8Adapter"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  adapter: Prisma8Adapter(),
  session:{
    strategy: 'jwt'
  }
})