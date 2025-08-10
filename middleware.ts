import { NextRequest, NextResponse } from "next/server";
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
    locales: ['en', 'tr'],
    defaultLocale: 'tr'
});

export const config = {
    matcher: ['/((?!api|_next|.*\\..*).*)']
};