#!/usr/bin/env node
import crypto from "node:crypto";

const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function encodeBase32(buf) {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return out;
}

function hashPasswordScrypt(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, Buffer.from(salt, "hex"), 64, {
      N: 16384,
      r: 8,
      p: 1,
    })
    .toString("hex");
  return `scrypt$${salt}$${derived}`;
}

const args = process.argv.slice(2);
const passArg = args.find((a) => a.startsWith("--password="));
const withMfa = args.includes("--with-mfa");

const password =
  (passArg ? passArg.slice("--password=".length) : "") ||
  process.env.ADMIN_PASSWORD_INPUT ||
  crypto.randomBytes(18).toString("base64url");

const generatedTempPassword = !passArg && !process.env.ADMIN_PASSWORD_INPUT;
const sessionSecret = crypto.randomBytes(32).toString("hex");
const passwordHash = hashPasswordScrypt(password);

console.log("# Copy these values into .env.local or Vercel Project Environment Variables:");
console.log(`ADMIN_USERNAME=${process.env.ADMIN_USERNAME || "admin"}`);
console.log(`ADMIN_PASSWORD_HASH=${passwordHash}`);
console.log(`SESSION_SECRET=${sessionSecret}`);
console.log("ADMIN_SESSION_VERSION=1");

if (withMfa) {
  const totpSecret = encodeBase32(crypto.randomBytes(20));
  console.log(`ADMIN_TOTP_SECRET=${totpSecret}`);
  console.log(
    `# Authenticator URI: otpauth://totp/MalaMahanadu:admin?secret=${totpSecret}&issuer=MalaMahanadu`,
  );
}

if (generatedTempPassword) {
  console.log(`# Generated one-time initial password (store securely, never commit): ${password}`);
}
