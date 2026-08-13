import { getAdminCredentials, setAdminCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const credentials = getAdminCredentials();

  if (username !== credentials.username || password !== credentials.password) {
    return Response.json({ error: "Invalid username or password." }, { status: 401 });
  }

  await setAdminCookie();
  return Response.json({ ok: true });
}
