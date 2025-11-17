import type { NextAuthConfig } from 'next-auth'; 

//src/auth.config.ts 認証設定ファイル
export const authConfig = { 
    pages: { signIn: '/login' }, 
    callbacks: { 
        authorized({ auth, request: { nextUrl } }) { // authはユーザーセッションが含まれる 
        const isLoggedIn = !!auth?.user;  // ユーザーがログインしているか(/dashboardがログイン後のページ)＜6-66
        const isOnDashboard = nextUrl.pathname.startsWith('/dashboard') || nextUrl.pathname.startsWith('/manage')  
        if (isOnDashboard) { 
            if (isLoggedIn) return true; 
            return Response.redirect(new URL('/login', nextUrl)); // ログインしていなければloginページにリダイレクト 
        } else if (isLoggedIn && nextUrl.pathname === '/login' ) { 
            return Response.redirect(new URL('/dashboard', nextUrl)); 
        } 
        return true; 
        }, 
    }, 
    providers: [], // ログインオプション auth/index.ts側で設定 
} satisfies NextAuthConfig;