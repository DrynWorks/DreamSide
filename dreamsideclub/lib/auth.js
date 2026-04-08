import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { z } from "zod";
import db from "./db";

const SESSION_COOKIE = "dreamside_session";
const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || "dreamside-dev-secret-change-in-production"
);

const authSchema = z.object({
  name: z.string().trim().min(2).max(60).optional(),
  email: z.string().trim().email(),
  password: z.string().min(6).max(72),
});

function normalizeUser(row) {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
  };
}

export function validateAuthInput(input, requireName = false) {
  const parsed = authSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      error: requireName
        ? "Preencha nome, email e senha validos."
        : "Preencha email e senha validos.",
    };
  }

  if (requireName && !parsed.data.name) {
    return { success: false, error: "Nome obrigatorio." };
  }

  return { success: true, data: parsed.data };
}

export function findUserByEmail(email) {
  return db
    .prepare("SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?")
    .get(email.toLowerCase());
}

export async function createUser({ name, email, password }) {
  const existingUser = findUserByEmail(email);

  if (existingUser) {
    throw new Error("Ja existe uma conta com esse email.");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const result = db
    .prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)")
    .run(name, email.toLowerCase(), passwordHash);

  return normalizeUser(
    db
      .prepare("SELECT id, name, email, created_at FROM users WHERE id = ?")
      .get(result.lastInsertRowid)
  );
}

export async function authenticateUser(email, password) {
  const user = findUserByEmail(email);

  if (!user) return null;

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) return null;

  return normalizeUser(user);
}

export async function createSession(user) {
  const token = await new SignJWT({
    sub: String(user.id),
    email: user.email,
    name: user.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);

    return {
      id: Number(payload.sub),
      email: payload.email,
      name: payload.name,
    };
  } catch {
    return null;
  }
}
