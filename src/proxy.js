import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server'

const privateRoute = ["/private", "/admin"]
const adminRoute = ["/dashboard"]
// This function can be marked `async` if using `await` inside
export async function proxy(req) {
    const token = await getToken({req})
    const reqPath = req.nextUrl.pathname;
    const isAuthinticated = Boolean(token);
    const isUser = token?.role === "user";
    const isAdmin = token?.role === "admin";
    const isPrivate = privateRoute.some(route=> reqPath.startsWith(route))

    // check admin route
    const isAdminRoute = adminRoute.some(route => reqPath.startsWith(route));

    // logic for private route only
    if(!isAuthinticated && isPrivate){
        const loginUrl = new URL('/api/auth/signin', req.url);
        loginUrl.searchParams.set("callbackUrl", reqPath);
        return NextResponse.redirect(loginUrl)
    }

    // logic for admin route
    if(isAdminRoute && (!isAuthinticated || !isAdmin)){
        return NextResponse.redirect(new URL('/forbiden', req.url))
        // return NextResponse.rewrite(new URL('/forbiden', req.url))
    }

    // console.log({token, isAuthinticated, isUser, isAdmin, reqPath, isPrivate, isAdmin, isAdminRoute});
    return NextResponse.next();
    // return NextResponse.redirect(new URL('/home', req.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
    matcher: ["/private/:path*", "/admin/:path*", "/dashboard/:path*"],
}