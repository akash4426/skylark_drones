import{NextResponse}from"next/server";import{connectionStatus}from"@/lib/monday";export async function GET(){return NextResponse.json(await connectionStatus())}
