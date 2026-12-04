import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/auth/setup/route";

// Runs against an in-memory PGlite database (NODE_ENV=test).

function signup(i: number, ip: string) {
  return POST(
    new NextRequest("http://localhost/api/auth/setup", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify({ workspaceName: `Test ${i}`, region: "Banyumas", name: "Tester", login: `signup${i}-${ip}@example.com`, password: "secret123", start: "empty" }),
    }),
  );
}

describe("sign-up", () => {
  it("allows only a few new workspaces per network every 15 minutes", async () => {
    for (let i = 0; i < 3; i++) expect((await signup(i, "10.9.9.9")).status).toBe(200);
    const blocked = await signup(3, "10.9.9.9");
    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toMatchObject({ error: "rate_limited" });
    // Another network is not affected.
    expect((await signup(4, "10.8.8.8")).status).toBe(200);
  }, 60_000);
});
