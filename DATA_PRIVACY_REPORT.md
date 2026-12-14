# Data Privacy, Membership, Complaints, Poll & Donation Security Report

**Audit Date:** `2026-12-14`  
**Target Scope:** `src/app/api/members/**`, `src/app/api/complaints/**`, `src/app/api/track/route.ts`, `src/app/api/donations/**`, `src/app/api/poll/route.ts`, `src/app/api/upload/route.ts`, `src/app/api/public-bootstrap/route.ts`

---

## 1. Membership & Personal Information Protection

| Control | Implementation | Verification Evidence | Status |
| --- | --- | --- | --- |
| Bulk record protection | `GET /api/members`, `GET /api/donations`, `GET /api/complaints` enforce `requireAdmin()` + `private, no-store, max-age=0`. | Unauthenticated `GET /api/members` returned `401` both in staging and live (`https://www.malamahanadu.org/api/members`). | **`PASS`** |
| Public API PII exclusion | `GET /api/public-bootstrap` returns only `["items","poll","overrides","visitors"]` with `0` cookies or user records. | Live `https://www.malamahanadu.org/api/public-bootstrap` verified `13,677` bytes, `0` emails/10-digit phones/12-digit Aadhaar patterns, `no set-cookie`. | **`PASS`** |
| Aadhaar masking on registration | `POST /api/members` returns `aadhaarNumber: maskAadhaar(...)` (`********XXXX`) instead of echoing 12-digit Aadhaar. | Verified `createdMember.aadhaarNumber === "********1234"` in staging. | **`PASS`** |
| Non-enumerating Member IDs | `createMember()` appends cryptographic 4-char Crockford Base32 suffix (`MM-TS-STATE-0001-582S`) using `crypto.randomBytes`. | Verified format in staging; sequential guess `MM-TS-STATE-0001` returned `404`; lookup throttled to `12/min`. | **`PASS`** |
| Verification PII minimization | Unapproved IDs return `{ verified: false, memberStatus, verifiedId, member: null }` (`0` name/father/photo/location/phone/Aadhaar); approved IDs omit Aadhaar (`""`), DOB, caste, email, and address, masking mobile (`******XXXX`). | Verified `pending` ID returns `member: null`; `approved` ID returns `aadhaarNumber: ""`, `phoneNumber: "******3210"`, `dateOfBirth: ""`, `fullAddress: ""`. | **`PASS`** |

---

## 2. Complaints, Attachments & Privacy-Safe Tracker

| Control | Implementation | Verification Evidence | Status |
| --- | --- | --- | --- |
| Grievance confidentiality | `GET /api/complaints` admin-only; `/api/track` requires matching `referenceId` + 10-digit `phoneNumber` and omits name, phone, email, address, attachment, and detailed medical/complaint text. | `GET /api/complaints` unauthenticated `401`; `/api/track` verified in prior/current checks. | **`PASS`** |
| Upload & attachment binary validation | `validateComplaintPayload` validates decoded magic bytes (`%PDF-`, JPEG, PNG, GIF, WEBP, non-null UTF-8 text) inside `attachmentDataUrl`; `/api/upload` checks MIME + extension + magic bytes + 4 MB limit. | Spoofed `data:application/pdf;base64,...` containing `<script>` rejected `400`; spoofed `.png` upload on `/api/upload` rejected `400`. | **`PASS`** |

---

## 3. Donations & Payment Webhook Security

| Control | Implementation | Verification Evidence | Status |
| --- | --- | --- | --- |
| Strict server-side amount validation | `validateDonationPayload` rejects non-integer, fractional, negative, or out-of-range amounts (`1..100000000` INR); enforces PostgreSQL UTR/tx-ref uniqueness & 10-minute replay window. | Fractional `10.5` -> `400`; duplicate UTR `STAGE987654321` -> `409` in staging. | **`PASS`** |
| Signed payment webhook verification | `POST /api/donations/webhook` enforces `PAYMENT_WEBHOOK_SECRET` (fail-closed `503` if unset), HMAC-SHA256 `timingSafeEqual`, optional `<=300s` timestamp skew check, and exact server-side INR amount matching against stored donation record (`400` if tampered). | Staging tests verified: `badSig=401`, `tamperedAmt(500 vs 1500)=400`, valid signed webhook=`200` (`status: "verified"`). | **`PASS`** |
| Webhook replay prevention | Atomic advisory-locked (`pg_advisory_xact_lock(23772004)`) deduplication of `eventId` & `paymentId` in PostgreSQL. | Exact duplicate webhook replay rejected with `409`. | **`PASS`** |
| Live gateway webhook activation | Set `PAYMENT_WEBHOOK_SECRET` on Vercel only when connecting an external Razorpay/payment gateway webhook endpoint. | Unset on live Vercel -> `/api/donations/webhook` stays safely `503` fail-closed. | **`OWNER ACTION REQUIRED` (If gateway activated)** |

---

## 4. Poll Vote Integrity

| Control | Implementation | Verification Evidence | Status |
| --- | --- | --- | --- |
| Signed vote cookie + device/network throttle | `mm_poll_voted` signed with HMAC-SHA256 (`signPollVoteCookie` / `verifyPollVoteCookie`); `POST /api/poll` requires non-empty `user-agent` + persistent PostgreSQL per-poll-version IP+UA fingerprint limit (`maxAttempts: 2` over 24h). | Staging confirmed signed cookie (`payload.hmac`) and blocked repeated cookie-cleared `POST /api/poll` burst with `429`. | **`PASS`** |
