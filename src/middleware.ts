import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
 
export async function middleware(request: NextRequest) {
	const sessionCookie = getSessionCookie(request); // Optionally pass config as the second argument if cookie name or prefix is customized.
	if (!sessionCookie) {
		return NextResponse.redirect(new URL("/", request.url));
	}
	return NextResponse.next();
}
 
export const config = {
matcher: ["/dashboard", "/flow", "/api/chat","/api/auth/subscription/cancel","/api/credit","/api/image","/api/extract-website","/api/generate","/api/parse-doc","/api/parse-pdf","/api/transcribe-audio","/api/tts","/api/user","/api/youtube-transcript","/api/credit/get-credit","/api/credit/update-credit"], // Specify the routes the middleware applies to
};
