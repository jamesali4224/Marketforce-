import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const SCOPES = [
  'https://www.googleapis.com/auth/forms.body',
  'https://www.googleapis.com/auth/forms.responses.readonly',
] as const;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

let isSigningIn = false;
let cachedAccessToken: string | null = null;

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const googleSignIn = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to retrieve Google Workspace access token.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => cachedAccessToken;

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

export interface CreatedGoogleForm {
  formId: string;
  title: string;
  responderUri: string;
  editUrl: string;
}

export interface FormApplicantResponse {
  responseId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  location: string;
  venues: string;
}

async function parseGoogleError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    return body?.error?.message || `Google API request failed (${res.status})`;
  } catch {
    return `Google API request failed (${res.status})`;
  }
}

export function getGoogleFormEmbedUrl(responderUri: string): string {
  try {
    const url = new URL(responderUri);
    url.searchParams.set('embedded', 'true');
    return url.toString();
  } catch {
    return responderUri.includes('?')
      ? `${responderUri}&embedded=true`
      : `${responderUri}?embedded=true`;
  }
}

export function buildFormFromUrl(rawUrl: string): CreatedGoogleForm {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('Enter a valid Google Form link.');
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Enter a complete URL starting with https://');
  }
  const isGoogleFormHost =
    parsed.hostname === 'docs.google.com' || parsed.hostname === 'forms.gle';
  if (!isGoogleFormHost) {
    throw new Error('Please enter a docs.google.com/forms or forms.gle link.');
  }
  const idMatch = parsed.pathname.match(/\/forms\/d\/(?:e\/)?([a-zA-Z0-9_-]+)/);
  const formId = idMatch?.[1] || 'external-form';
  parsed.searchParams.delete('embedded');
  const responderUri = parsed.toString();

  return {
    formId,
    title: 'Marketforce Mystery Shopper Application',
    responderUri,
    editUrl: responderUri,
  };
}

export async function createEvaluatorGoogleForm(
  accessToken: string
): Promise<CreatedGoogleForm> {
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: 'Marketforce Mystery Shopper Application',
        documentTitle: 'Marketforce Mystery Shopper Application',
      },
    }),
  });

  if (!createRes.ok) {
    throw new Error(await parseGoogleError(createRes));
  }

  const created = await createRes.json();
  const formId: string = created.formId;
  const safeFormId = encodeURIComponent(formId.trim());

  const batchRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            updateFormInfo: {
              info: {
                description:
                  'Apply to join our network of 400,000+ certified Marketforce mystery shoppers across North America. Complete your application below to evaluate Retail Stores, Banks, Gas Stations, and Post Offices with flexible hours and fair pay.',
              },
              updateMask: 'description',
            },
          },
          {
            createItem: {
              item: {
                title: 'Full Name',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 0 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Email Address',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 1 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Phone Number',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 2 },
            },
          },
          {
            createItem: {
              item: {
                title: 'City & State / Province',
                questionItem: {
                  question: {
                    required: true,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 3 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Preferred Schedule Availability',
                questionItem: {
                  question: {
                    required: true,
                    choiceQuestion: {
                      type: 'RADIO',
                      options: [
                        { value: 'Weekdays & Weekends (Most Flexible)' },
                        { value: 'Weekdays Only' },
                        { value: 'Evenings & Weekends' },
                        { value: 'Weekends Only' },
                      ],
                    },
                  },
                },
              },
              location: { index: 4 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Venues You Are Interested In Evaluating',
                questionItem: {
                  question: {
                    required: true,
                    choiceQuestion: {
                      type: 'CHECKBOX',
                      options: [
                        { value: 'Retail Stores' },
                        { value: 'Banks' },
                        { value: 'Gas Stations' },
                        { value: 'Post Office' },
                      ],
                    },
                  },
                },
              },
              location: { index: 5 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Desired Assignments per Week',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: false },
                  },
                },
              },
              location: { index: 6 },
            },
          },
          {
            createItem: {
              item: {
                title: 'Prior Customer Service or Evaluation Experience',
                questionItem: {
                  question: {
                    required: false,
                    textQuestion: { paragraph: true },
                  },
                },
              },
              location: { index: 7 },
            },
          },
        ],
      }),
    }
  );

  if (!batchRes.ok) {
    throw new Error(await parseGoogleError(batchRes));
  }

  return {
    formId,
    title: created.info?.title || 'Marketforce Mystery Shopper Application',
    responderUri: created.responderUri,
    editUrl: `https://docs.google.com/forms/d/${safeFormId}/edit`,
  };
}

export async function fetchGoogleFormResponses(
  accessToken: string,
  formId: string
): Promise<FormApplicantResponse[]> {
  const safeFormId = encodeURIComponent(formId.trim());

  const [formRes, responsesRes] = await Promise.all([
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}/responses`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  ]);

  if (!formRes.ok) {
    throw new Error(await parseGoogleError(formRes));
  }
  if (!responsesRes.ok) {
    throw new Error(await parseGoogleError(responsesRes));
  }

  const formJson = await formRes.json();
  const responsesJson = await responsesRes.json();

  const questionTitleById = new Map<string, string>();
  for (const item of formJson.items || []) {
    const qId = item?.questionItem?.question?.questionId;
    if (qId && item?.title) {
      questionTitleById.set(qId, item.title);
    }
  }

  const responses: any[] = responsesJson.responses || [];
  return responses.map((resp) => {
    const answersByTitle = new Map<string, string>();
    const answers = resp.answers || {};
    for (const [qId, ansObj] of Object.entries<any>(answers)) {
      const title = questionTitleById.get(qId) || qId;
      const textList: string[] =
        ansObj?.textAnswers?.answers?.map((a: any) => a.value).filter(Boolean) || [];
      answersByTitle.set(title, textList.join(', '));
    }

    return {
      responseId: resp.responseId || '',
      submittedAt: resp.lastSubmittedTime || '',
      fullName: answersByTitle.get('Full Name') || 'Applicant',
      email: answersByTitle.get('Email Address') || '',
      location: answersByTitle.get('City & State / Province') || '',
      venues: answersByTitle.get('Venues You Are Interested In Evaluating') || '',
    };
  });
}
