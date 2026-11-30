# Security Specification & Payload-First TDD — Marketforce Registration Form

## 1. Data Invariants

1. **Default Deny Safety Net**: All unmatched paths in Firestore are denied (`allow read, write: if false`).
2. **Public Submission, Zero Public Read (PII Isolation)**: Any visitor can create a registration document in `/registrations/{registrationId}` if and only if the payload strictly conforms to the `Registration` schema, has `status == 'submitted'`, and uses `request.time` for `createdAt`. Because registrations contain PII (`fullName`, `email`, `phone`, `location`), `get`, `list`, `update`, and `delete` are strictly restricted to verified Marketforce administrators (`isAdmin()`).
3. **No Ghost / Shadow Fields**: Payloads on `create` must contain exact required fields and only allowed fields (`hasAll` + `hasOnly`).
4. **Immutable Core Fields on Admin Update**: When an admin marks a registration as `'reviewed'`, only `status` may change (`affectedKeys().hasOnly(['status'])`), and `createdAt` / applicant identity fields remain immutable.
5. **Bounded Arrays & Strings**: Every string field enforces strict `size()` limits, `referenceId` matches `^MF-[0-9]{6}$`, `email` matches email regex, and `venues` is a list of `<= 4` allowed venue labels.
6. **Verified Admin Email Enforcement**: Admin access checks `request.auth != null && request.auth.token.email_verified == true` before evaluating admin email or `/admins/{uid}` existence.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)

1. **Unauthenticated PII Read (`get` / `list` on `/registrations`)**: Non-admin attempts to read `/registrations` -> **DENIED**.
2. **Non-Admin Authenticated PII Read**: Signed-in non-admin user attempts `get` / `list` on `/registrations` -> **DENIED**.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: 'jamesali4224@gmail.com'` and `email_verified: false` attempts to read `/registrations` -> **DENIED**.
4. **Shadow / Ghost Field Injection**: `create` on `/registrations/{id}` includes extra field `{ isVerified: true }` -> **DENIED**.
5. **Admin Status Bypass on Create**: Visitor submits `status: 'reviewed'` instead of `'submitted'` -> **DENIED**.
6. **Client-Spoofed Timestamp**: Visitor submits `createdAt` as a client string or past timestamp instead of `request.time` -> **DENIED**.
7. **ID Poisoning**: `create` with oversized or malformed document ID (`../../etc/passwd` or 500-char ID) -> **DENIED**.
8. **Oversized String / Denial-of-Wallet**: `create` with 50KB `notes` or 10KB `fullName` -> **DENIED**.
9. **Unbounded or Poisoned `venues` Array**: `create` with 100 items in `venues` or unknown venue string -> **DENIED**.
10. **Invalid Email / Phone Format**: `create` with malformed email (`not-an-email`) or empty phone -> **DENIED**.
11. **Admin Privilege Escalation**: Non-admin attempts to write `/admins/{uid}` -> **DENIED**.
12. **Mutation of Applicant Data on Update**: Update attempts to alter `email`, `fullName`, or `createdAt` -> **DENIED**.
