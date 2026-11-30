import { describe, expect, it } from "vitest";
import { claimHash, createClaim, fromHex, toHex, TXN_PATTERN } from "./claim";

describe("claim secret", () => {
  it("hashes the secret's 32 bytes, not its hex text (vector shared with EventAPI)", async () => {
    expect(await claimHash("00".repeat(32))).toBe("66687aadf862bd776c8fc18b8e9f8e20089714856ee233b3902a591d0d5f2925");
  });

  it("creates a 64-hex secret whose hash matches", async () => {
    const { secret, hash } = await createClaim();
    expect(secret).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(await claimHash(secret)).toBe(hash);
  });

  it("creates a different secret each time", async () => {
    const [a, b] = await Promise.all([createClaim(), createClaim()]);
    expect(a.secret).not.toBe(b.secret);
  });

  it("round-trips hex", () => {
    const bytes = new Uint8Array([0, 1, 15, 16, 255]);
    expect(toHex(bytes)).toBe("00010f10ff");
    expect(fromHex("00010f10ff")).toEqual(bytes);
  });

  it("accepts only Paddle transaction IDs EventAPI accepts", () => {
    expect(TXN_PATTERN.test("txn_01h8bxvfz4a5y3qbqk0dqzvqz7")).toBe(true);
    expect(TXN_PATTERN.test("txn_01H8BXVFZ4A5Y3QBQK0DQZVQZ7")).toBe(false);
    expect(TXN_PATTERN.test("txn_short")).toBe(false);
    expect(TXN_PATTERN.test("ord_01h8bxvfz4a5y3qbqk0dqzvqz7")).toBe(false);
  });
});
