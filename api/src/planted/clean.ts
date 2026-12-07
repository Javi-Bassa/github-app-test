import { randomBytes, timingSafeEqual } from "node:crypto"

export function newToken(): string {
    return randomBytes(32).toString("base64url")
}

export function sameToken(a: string, b: string): boolean {
    const left = Buffer.from(a)
    const right = Buffer.from(b)
    return left.length === right.length && timingSafeEqual(left, right)
}
