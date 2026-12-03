# Security Specification & Hardened Rules Verification

## 1. Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` are denied.
2. **PII Isolation**: User email addresses, student registration details (name, gender, DOB, birthplace, current address, national ID, phone number), and GitHub metadata live exclusively under `/users/{userId}/private/{docId}` and are readable/writable only by the owning user or verified Master Admin.
3. **Zero Privilege Escalation**: Newly created `/users/{userId}` documents by non-admin users must have `role == 'student'` and `status == 'active'`. Standard users cannot modify `role`, `status`, `uid`, or `createdAt` on updates.
4. **Master Admin Verification**: Master Admin status requires `request.auth.token.email_verified == true` and either the bootstrapped admin email (`otpcambodia@gmail.com`) or an existing `/admins/{uid}` document.
5. **Project Ownership & Master Gate**: `/projects/{projectId}/files/{fileId}` and `/projects/{projectId}/versions/{versionId}` validate parent project existence and ownership via `get(/databases/$(database)/documents/projects/$(projectId))` on single-document operations and enforce `resource.data.ownerId == request.auth.uid` on list queries.
6. **Temporal & ID Integrity**: Document IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars) and timestamps match `request.time`.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Self-Admin Escalation**: Student writes `/users/uid1` with `role: "admin"` -> `PERMISSION_DENIED`.
2. **Shadow Field Injection**: Student updates `/users/uid1` adding `isAdmin: true` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `email: "otpcambodia@gmail.com"` and `email_verified: false` attempts to write `/courses/c1` -> `PERMISSION_DENIED`.
4. **Cross-User PII Read**: Student `uid2` reads `/users/uid1/private/info` -> `PERMISSION_DENIED`.
5. **Cross-User Project Read**: Student `uid2` lists `/projects` without `where('ownerId', '==', 'uid2')` -> `PERMISSION_DENIED`.
6. **Orphaned Project File Create**: Student creates `/projects/nonexistent/files/f1` -> `PERMISSION_DENIED`.
7. **Hijacked File Owner**: Student `uid2` creates `/projects/p1_owned_by_uid1/files/f2` with `ownerId: "uid2"` -> `PERMISSION_DENIED`.
8. **Oversized ID Poisoning**: Attacker targets `/projects/${'a'.repeat(500)}` -> `PERMISSION_DENIED`.
9. **Immutable Timestamp Tampering**: Student updates `/projects/p1` changing `createdAt` -> `PERMISSION_DENIED`.
10. **Client-Spoofed Timestamp**: Student creates `/projects/p1` with backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
11. **Student Course Mutation**: Student attempts to create or publish `/courses/c99` -> `PERMISSION_DENIED`.
12. **Status Unsuspension Bypass**: Suspended student attempts to update `/users/uid1` setting `status: "active"` -> `PERMISSION_DENIED`.
