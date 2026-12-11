import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { twoFactor } from "better-auth/plugins"


export const auth = betterAuth({
    plugins:[
        twoFactor()
    ],
    //Conexión DB
    database: new Pool({
        connectionString: process.env.DB_URL,
        ssl: true
    }),

    //Email provider
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
    },

    emailVerification:{
        sendOnSignIn: true,
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        sendVerificationEmail : async ({user, url, token}) => {
            console.log("Verification email: ", {user, url, token})
        },
    },

    //Providers
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }
    }
})