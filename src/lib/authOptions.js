import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { dbConnect } from "@/lib/dbConnect";
import bcrypt from "bcryptjs"

export const authOptions = {
    // Configure one or more authentication providers
    providers: [
        CredentialsProvider({
            // name 
            name: 'name & password',

            // input form
            credentials: {
                email: { label: "Email", type: "email", placeholder: "Eamil" },
                password: { label: "Password", type: "password", placeholder: "Password" }
            },
            async authorize(credentials, req) {
                // my own login logic
                const { email, password } = credentials;
                // find user
                // const user = userList.find(u => u.name==username);
                const user = await dbConnect("users").findOne({ email })
                // if user not found
                if (!user) return null;
                // check password
                // const isValidUser = user.password == password;
                const isValidPass = await bcrypt.compare(password, user?.password);
                if (isValidPass) {
                    return user;
                }
                return null
            }
        }),
        // ...add more providers here
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET
        })
    ],
    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {
            try {
                const payload = {
                    ...user,
                    provider: account.provider,
                    providerId: account.providerAccountId,
                    createdAt: new Date().toISOString(),
                    role: "user"
                }
                if (!user?.email) {
                    return false
                }
                const isExist = await dbConnect("users").findOne({ email: user?.email, providerId: account.providerAccountId })
                if (!isExist) {
                    const result = await dbConnect("users").insertOne(payload)
                }
                return true
            } catch (error) {
                return false
            }
        },
        // async redirect({ url, baseUrl }) {
        //     return baseUrl
        // },
        async session({ session, token, user }) {
            if (token) {
                session.role = token.role
            }
            return session
        },
        async jwt({ token, user, account, profile, isNewUser }) {
            if (user) {
                token.email = user.email,
                    token.role = user.role
            }
            return token
        }
    }
}