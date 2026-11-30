/**
 * Payload-First Security TDD Spec Verification for Marketforce Registrations
 * Validates the "Dirty Dozen" adversarial payloads against the Registration schema invariants.
 */

export const DIRTY_DOZEN_PAYLOADS = [
  {
    name: '01. Unauthenticated list/get on /registrations',
    operation: 'list',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '02. Signed-in non-admin read on /registrations',
    operation: 'get',
    auth: { uid: 'user-1', email: 'visitor@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '03. Unverified admin email spoof',
    operation: 'list',
    auth: { uid: 'spoof-1', email: 'jamesali4224@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '04. Shadow ghost field injection on create',
    operation: 'create',
    payload: {
      referenceId: 'MF-123456',
      fullName: 'Alex Rivera',
      email: 'alex@example.com',
      phone: '5552348910',
      location: 'Austin, TX',
      availability: 'Weekdays Only',
      venues: ['Retail Stores'],
      weeklyAssignments: 4,
      notes: '',
      status: 'submitted',
      createdAt: 'REQUEST_TIME',
      isVerified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '05. Status bypass (status=reviewed on create)',
    operation: 'create',
    payload: { status: 'reviewed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '06. Client-spoofed createdAt timestamp',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '07. Document ID poisoning',
    operation: 'create',
    docId: 'invalid/path/../id',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '08. Oversized notes string (> 1000 chars)',
    operation: 'create',
    payload: { notes: 'a'.repeat(5000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '09. Poisoned venues array (> 4 items or disallowed value)',
    operation: 'create',
    payload: { venues: ['Retail Stores', 'Unknown Venue'] },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Invalid email format',
    operation: 'create',
    payload: { email: 'not-an-email' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Non-admin write to /admins',
    operation: 'create',
    path: '/admins/attacker',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Mutating applicant PII on update',
    operation: 'update',
    affectedKeys: ['email', 'status'],
    expected: 'PERMISSION_DENIED',
  },
];
