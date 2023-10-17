import { revalidateTag } from "next/cache"
import { NextResponse } from 'next/server'
import { headers } from "next/headers"
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook"

const secret = process.env.SANITY_WEBHOOK_SECRET

export async function POST(request) {
    try {
        const headersList = headers()
        const signature = headersList.get(SIGNATURE_HEADER_NAME)
        const text = await request.text()
        if (!isValidSignature(text, signature, secret)) {
            return NextResponse.json({ message: `Invalid Signature`}, {status: 401})
        }
        const json = JSON.parse(text)
        const tag = json._id
        revalidateTag(tag)
        return NextResponse.json({ message: 'Success'}, {status: 200})
    } catch {
        return NextResponse.json({ error: 'Internal Service Error'}, {status: 500})
    }
}
