import { authOptions } from "@/lib/authOptions"
import NextAuth from "next-auth"


// dummy user credintials
// const userList = [
//     {name: "tisha", password: 1234},
//     {name: "nisho", password: 5678}
// ]


const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }