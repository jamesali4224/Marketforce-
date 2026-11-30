import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

// Blueprint-synchronized validation constants
export const REGISTRATION_CONSTRAINTS = {
  fullName: { minLength: 2, maxLength: 100 },
  email: {
    minLength: 5,
    maxLength: 160,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  },
  phone: { minLength: 7, maxLength: 30 },
  location: { minLength: 2, maxLength: 120 },
  notes: { maxLength: 1000 },
  referencePattern: /^MF-[0-9]{6}$/,
  weeklyAssignments: { min: 1, max: 12 },
  allowedAvailability: [
    'Weekdays & Weekends (Most Flexible)',
    'Weekdays Only',
    'Evenings & Weekends',
    'Weekends Only',
  ] as const,
  allowedVenues: [
    'Retail Stores',
    'Banks',
    'Gas Stations',
    'Post Office',
  ] as const,
};

export const ADMIN_EMAIL = 'jamesali4224@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup Firestore connectivity check
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  venues: string[];
  weeklyAssignments: number;
  notes?: string;
}

export interface RegistrationRecord extends RegistrationPayload {
  id: string;
  referenceId: string;
  status: 'submitted' | 'reviewed';
  createdAt: Timestamp | null;
}

export async function submitRegistrationToFirestore(
  input: RegistrationPayload
): Promise<{ docId: string; referenceId: string }> {
  const referenceId = `MF-${String(Math.floor(100000 + Math.random() * 900000))}`;
  const docId = `${referenceId}-${Date.now()}`;
  const path = `registrations/${docId}`;

  const sanitizedVenues = input.venues
    .filter((v): v is (typeof REGISTRATION_CONSTRAINTS.allowedVenues)[number] =>
      (REGISTRATION_CONSTRAINTS.allowedVenues as readonly string[]).includes(v)
    )
    .slice(0, 4);

  const sanitizedAvailability = (
    REGISTRATION_CONSTRAINTS.allowedAvailability as readonly string[]
  ).includes(input.availability)
    ? input.availability
    : REGISTRATION_CONSTRAINTS.allowedAvailability[0];

  const weeklyAssignments = Math.min(
    REGISTRATION_CONSTRAINTS.weeklyAssignments.max,
    Math.max(
      REGISTRATION_CONSTRAINTS.weeklyAssignments.min,
      Math.round(input.weeklyAssignments)
    )
  );

  const trimmedNotes = (input.notes || '')
    .trim()
    .slice(0, REGISTRATION_CONSTRAINTS.notes.maxLength);

  const documentData: Record<string, unknown> = {
    referenceId,
    fullName: input.fullName.trim().slice(0, REGISTRATION_CONSTRAINTS.fullName.maxLength),
    email: input.email.trim().slice(0, REGISTRATION_CONSTRAINTS.email.maxLength),
    phone: input.phone.trim().slice(0, REGISTRATION_CONSTRAINTS.phone.maxLength),
    location: input.location.trim().slice(0, REGISTRATION_CONSTRAINTS.location.maxLength),
    availability: sanitizedAvailability,
    venues: sanitizedVenues,
    weeklyAssignments,
    status: 'submitted',
    createdAt: serverTimestamp(),
  };

  if (trimmedNotes.length > 0) {
    documentData.notes = trimmedNotes;
  }

  try {
    await setDoc(doc(db, 'registrations', docId), documentData);
    return { docId, referenceId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function markRegistrationReviewed(docId: string): Promise<void> {
  const path = `registrations/${docId}`;
  try {
    await updateDoc(doc(db, 'registrations', docId), {
      status: 'reviewed',
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeToRegistrations(
  onData: (rows: RegistrationRecord[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = 'registrations';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: RegistrationRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          referenceId: String(data.referenceId || ''),
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          location: String(data.location || ''),
          availability: String(data.availability || ''),
          venues: Array.isArray(data.venues) ? data.venues.map(String) : [],
          weeklyAssignments: Number(data.weeklyAssignments || 1),
          notes: typeof data.notes === 'string' ? data.notes : undefined,
          status: data.status === 'reviewed' ? 'reviewed' : 'submitted',
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt : null,
        };
      });
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToAuth(
  onChange: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, onChange);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export function isAuthorizedAdmin(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}
