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
  return `scrypt:${salt}:${derived}`;
}

const args = process.argv.slice(2);
const passArg = args.find((a) => a.startsWith("--password="));
const userArg = args.find((a) => a.startsWith("--user="));
const mfaOnly = args.includes("--mfa-only");
const withMfa = args.includes("--with-mfa") || mfaOnly;
const username =
  (userArg ? userArg.slice("--user=".length).trim() : "") ||
  process.env.ADMIN_USERNAME ||
  "admin";

const password =
  (passArg ? passArg.slice("--password=".length) : "") ||
  process.env.ADMIN_PASSWORD_INPUT ||
  crypto.randomBytes(18).toString("base64url");

const generatedTempPassword = !passArg && !process.env.ADMIN_PASSWORD_INPUT;

console.log("# Copy these values into .env.local or Vercel Project Environment Variables:");
if (!mfaOnly) {
  const sessionSecret = crypto.randomBytes(32).toString("hex");
  const passwordHash = hashPasswordScrypt(password);
  console.log(`ADMIN_USERNAME=${username}`);
  console.log(`ADMIN_PASSWORD_HASH=${passwordHash}`);
  console.log(`SESSION_SECRET=${sessionSecret}`);
  console.log("ADMIN_SESSION_VERSION=2");
}

if (withMfa) {
  const totpSecret = encodeBase32(crypto.randomBytes(20));
  const recoveryPlain = [];
  const recoveryHashes = [];
  for (let i = 0; i < 8; i += 1) {
    const raw = encodeBase32(crypto.randomBytes(8)).slice(0, 12);
    const formatted = `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
    recoveryPlain.push(formatted);
    recoveryHashes.push(crypto.createHash("sha256").update(raw, "utf8").digest("hex"));
  }
  console.log(`ADMIN_TOTP_SECRET=${totpSecret}`);
  console.log(`ADMIN_RECOVERY_CODES_HASHES=${recoveryHashes.join(",")}`);
  console.log(
    `# Authenticator URI: otpauth://totp/MalaMahanadu:${encodeURIComponent(username)}?secret=${totpSecret}&issuer=MalaMahanadu`,
  );
  console.log("# One-time MFA Recovery Codes (store securely offline; never commit):");
  recoveryPlain.forEach((code, idx) => {
    console.log(`#   ${idx + 1}. ${code}`);
  });
}

if (!mfaOnly && generatedTempPassword) {
  console.log(`# Generated one-time initial password (store securely, never commit): ${password}`);
}
