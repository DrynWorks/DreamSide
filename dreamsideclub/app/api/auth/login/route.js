import { NextResponse } from "next/server";
import { authenticateUser, createSession, validateAuthInput } from "../../../../lib/auth";

export async function POST(request) {
  const body = await request.json();
  const parsed = validateAuthInput(body, false);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const user = await authenticateUser(parsed.data.email, parsed.data.password);

  if (!user) {
    return NextResponse.json({ error: "Email ou senha invalidos." }, { status: 401 });
  }

  await createSession(user);

  return NextResponse.json({ user });
}
