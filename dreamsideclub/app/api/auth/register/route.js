import { NextResponse } from "next/server";
import { createSession, createUser, validateAuthInput } from "../../../../lib/auth";

export async function POST(request) {
  const body = await request.json();
  const parsed = validateAuthInput(body, true);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const user = await createUser(parsed.data);
    await createSession(user);

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Nao foi possivel criar a conta." },
      { status: 400 }
    );
  }
}
