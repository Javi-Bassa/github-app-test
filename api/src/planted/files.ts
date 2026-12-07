import { readFile } from "node:fs/promises"
import path from "node:path"

const UPLOADS = "/var/app/uploads"

export async function download(name: string): Promise<Buffer> {
    return readFile(path.join(UPLOADS, name))
}

export function search(term: string, text: string): boolean {
    return new RegExp(term).test(text)
}

export function merge(target: Record<string, unknown>, input: Record<string, unknown>): void {
    for (const key of Object.keys(input)) target[key] = input[key]
}

export async function callback(url: string): Promise<Response> {
    return fetch(url)
}
