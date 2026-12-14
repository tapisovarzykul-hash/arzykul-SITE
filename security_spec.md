# Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default-Deny Catch-All**: Any unmatched document path (`/{document=**}`) is strictly denied.
2. **Verified Admin Content Management**: Only verified admins (`tapisovarzykul@gmail.com` with `email_verified == true` or a user whose `users/{uid}.role == 'admin'` with `email_verified == true`) may create, update, or delete records in `historical_places`, `historical_figures`, `writers`, `categories`, `images`, and `virtual_tours`.
3. **Publication Isolation on Public Reads**: Public visitors may only `get` or `list` documents in content collections whose `status == 'published'`. Draft documents (`status == 'draft'`) are readable exclusively by verified admins.
4. **PII Isolation & Anti-Privilege-Escalation on `/users/{userId}`**:
   - Users can only `get` their own profile (`userId == request.auth.uid`) unless the requester is an admin.
   - Only verified admins can `list` `/users`.
   - On self-registration (`create`), non-admin users are locked to `role == 'user'` and `uid == request.auth.uid`.
   - On profile self-update, users may only mutate `['displayName', 'photoURL', 'updatedAt']` and cannot alter `role`, `uid`, `email`, or `createdAt`.
5. **Path & Size Hardening**: Every document ID path variable is guarded by `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars), every string enforces `.size()` limits matching `firebase-blueprint.json`, and arrays enforce bounded `.size()` limits plus first-element type validation.
6. **Temporal Integrity**: `createdAt` must equal `request.time` on `create` and remain immutable on `update`. `updatedAt` must equal `request.time` on both `create` and `update`.
7. **Referential Integrity**: When `virtual_tours` references a `placeSlug` or `images` has `entityType == 'place'` with a non-empty `placeSlug`, `historical_places/{placeSlug}` must exist (`exists(...) || existsAfter(...)`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Privilege Escalation on Create (`/users/attacker1`)**: `{ "uid": "attacker1", "email": "a@example.com", "displayName": "A", "photoURL": "", "role": "admin", "createdAt": "<now>", "updatedAt": "<now>" }`
2. **Privilege Escalation on Update (`/users/user1`)**: Updating `role` from `"user"` to `"admin"` as `"user1"`.
3. **PII Blanket Read (`/users/victimUid`)**: Non-admin authenticated user attempting `getDoc` on another user's document or `getDocs(collection(db, 'users'))`.
4. **Unverified Email Admin Spoof**: Token has `email: "tapisovarzykul@gmail.com"` with `email_verified: false` attempting admin write to `/historical_places/burana`.
5. **Non-Admin Content Write (`/historical_places/fake`)**: Regular signed-in user attempting `setDoc` on `historical_places`.
6. **Shadow Ghost Field Injection (`/historical_places/burana`)**: Admin payload containing all required fields plus `"extraGhostField": true` (must fail `hasOnly(...)`).
7. **Draft Leak via List Query (`/historical_places`)**: Unauthenticated or non-admin user executing `getDocs(collection(db, 'historical_places'))` without `where('status', '==', 'published')`.
8. **Oversized String / Resource Exhaustion (`/writers/w1`)**: Writing a 10,000-character `shortBio` exceeding `maxLength: 500`.
9. **ID Poisoning (`/categories/bad$$id!`)**: Document ID failing `^[a-zA-Z0-9_-]+$` or exceeding 128 bytes.
10. **Immutable Field Tampering (`/historical_places/burana`)**: Updating `createdAt` or `createdBy` on an existing document.
11. **Timestamp Forgery (`/historical_figures/manas`)**: Submitting a client-forged `createdAt` or `updatedAt` that does not match `request.time`.
12. **Orphaned Virtual Tour (`/virtual_tours/orphan`)**: Creating a `virtual_tours` record pointing to a non-existent `placeSlug: "does-not-exist"`.
