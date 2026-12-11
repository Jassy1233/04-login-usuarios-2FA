import { twoFactorClient } from "better-auth/plugins"
import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    plugins:[
        twoFactorClient({
            twoFactorPage: '/auth/login/two-factor'
        })
    ],
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.DB_URL
})