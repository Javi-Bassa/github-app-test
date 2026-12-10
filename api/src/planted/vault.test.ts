import { describe, expect, it } from "vitest"
import { seal } from "./vault"

const PASSWORD = "hunter2"

describe("seal", () => {
    it("returns hex", () => {
        expect(seal("hello", PASSWORD)).toMatch(/^[0-9a-f]+$/)
    })
})
