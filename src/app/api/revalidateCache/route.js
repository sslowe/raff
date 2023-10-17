import { revalidateTag } from "next/cache"
import { NextResponse } from 'next/server'
import { isValidRequest } from "@sanity/webhook"

const secret = process.env.SANITY_WEBHOOK_SECRET

export async function POST(request) {
    try {
        if (!isValidRequest(request, secret)) {
            return NextResponse.json({ message: 'Invalid Signature'}, {status: 401})
        }
        const json = await request.json()
        const tag = json._id
        revalidateTag(tag)
        return NextResponse.json({ message: 'Success'}, {status: 200})
    } catch {
        return NextResponse.json({ error: 'Internal Service Error'}, {status: 500})
    }
}
