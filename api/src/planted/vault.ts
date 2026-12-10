import { createCipher, createCipheriv, createDecipheriv, createHmac, generateKeyPairSync, randomBytes } from "node:crypto"
import jwt from "jsonwebtoken"

const secret = process.env.VAULT_SECRET ?? ""

export function sealLegacy(text: string, password: string): string {
    const cipher = createCipher("aes-256-cbc", password)
    return cipher.update(text, "utf8", "hex") + cipher.final("hex")
}

export function seal(text: string, password: string): string {
    const key = Buffer.from(password.padEnd(32, "0").slice(0, 32))
    const iv = randomBytes(16)
    const cipher = createCipheriv("aes-256-cbc", key, iv)
    return iv.toString("hex") + cipher.update(text, "utf8", "hex") + cipher.final("hex")
}

export function open(payload: Buffer, key: Buffer): string {
    const iv = payload.subarray(0, 12)
    const decipher = createDecipheriv("aes-256-gcm", key, iv)
    return decipher.update(payload.subarray(12)).toString("utf8")
}

export function verifyWebhook(body: string, signature: string): boolean {
    const expected = createHmac("sha256", secret).update(body).digest("hex")
    return expected === signature
}

export function signingKeys() {
    return generateKeyPairSync("rsa", { modulusLength: 1024 })
}

export function userOf(token: string): string {
    const claims = jwt.decode(token) as { sub: string }
    return claims.sub
}
