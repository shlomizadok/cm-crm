// app/cm2Client.ts
export const CM2_BASE =
  process.env.NEXT_PUBLIC_CM2_BASE ?? "http://localhost:8080";
export const CM2_API_BASE =
  process.env.NEXT_PUBLIC_CM2_API_BASE ?? "http://localhost:8080/api";

export async function cm2Fetch<T = unknown>(path: string) {
  const res = await fetch(`${CM2_API_BASE}${path}`, {
    credentials: "include", // send cookies
  });

  if (!res.ok) {
    throw new Error(`CM2 request failed: ${res.status}`);
  }

  return res.json() as Promise<T>;
}
