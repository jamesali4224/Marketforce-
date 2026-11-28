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
  'https://www.googleapis.com/auth/spreadsheets',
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

export interface CreatedGoogleSheet {
  spreadsheetId: string;
  spreadsheetUrl: string;
  sheetTitle: string;
}

export interface SheetLeadRow {
  timestamp: string;
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  venues: string;
  weeklyTarget: string;
  notes: string;
  source: string;
}

async function parseGoogleError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    return body?.error?.message || `Google API request failed (${res.status})`;
  } catch {
    return `Google API request failed (${res.status})`;
  }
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
        title: 'Market Force & BARE Evaluator Registration',
        documentTitle: 'Market Force & BARE Evaluator Registration',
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
                  'Register your interest to join our network of 400,000+ certified Market Force & BARE mystery shoppers across North America. Enjoy extra income, fair pay, and flexible hours.',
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
    title: created.info?.title || 'Market Force & BARE Evaluator Registration',
    responderUri: created.responderUri,
    editUrl: `https://docs.google.com/forms/d/${safeFormId}/edit`,
  };
}

export async function createEvaluatorGoogleSheet(
  accessToken: string
): Promise<CreatedGoogleSheet> {
  const res = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: 'Market Force & BARE Evaluator Leads',
      },
      sheets: [
        {
          properties: {
            title: 'Evaluator Submissions',
          },
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(await parseGoogleError(res));
  }

  const data = await res.json();
  const spreadsheetId: string = data.spreadsheetId;
  const spreadsheetUrl: string = data.spreadsheetUrl;
  const sheetTitle: string =
    data.sheets?.[0]?.properties?.title || 'Evaluator Submissions';

  const safeId = encodeURIComponent(spreadsheetId.trim());
  const safeRange = encodeURIComponent(`'${sheetTitle}'!A1:K1`);

  const headerRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [
          [
            'Submitted At',
            'Reference ID',
            'Full Name',
            'Email Address',
            'Phone Number',
            'City & State/Province',
            'Availability',
            'Venues',
            'Weekly Target',
            'Experience Notes',
            'Source',
          ],
        ],
      }),
    }
  );

  if (!headerRes.ok) {
    throw new Error(await parseGoogleError(headerRes));
  }

  return {
    spreadsheetId,
    spreadsheetUrl,
    sheetTitle,
  };
}

export async function appendSubmissionToGoogleSheet(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  row: SheetLeadRow
): Promise<void> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const safeRange = encodeURIComponent(`'${sheetTitle}'!A:K`);

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [
          [
            row.timestamp,
            row.referenceId,
            row.fullName,
            row.email,
            row.phone,
            row.location,
            row.availability,
            row.venues,
            row.weeklyTarget,
            row.notes,
            row.source,
          ],
        ],
      }),
    }
  );

  if (!res.ok) {
    throw new Error(await parseGoogleError(res));
  }
}

export async function readSheetRows(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string
): Promise<SheetLeadRow[]> {
  const safeId = encodeURIComponent(spreadsheetId.trim());
  const safeRange = encodeURIComponent(`'${sheetTitle}'!A2:K100`);

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error(await parseGoogleError(res));
  }

  const data = await res.json();
  const rows: string[][] = data.values || [];
  return rows.map((r) => ({
    timestamp: r[0] || '',
    referenceId: r[1] || '',
    fullName: r[2] || '',
    email: r[3] || '',
    phone: r[4] || '',
    location: r[5] || '',
    availability: r[6] || '',
    venues: r[7] || '',
    weeklyTarget: r[8] || '',
    notes: r[9] || '',
    source: r[10] || 'Google Sheet',
  }));
}

export async function syncGoogleFormResponsesToSheet(
  accessToken: string,
  formId: string,
  spreadsheetId: string,
  sheetTitle: string
): Promise<{ syncedCount: number; totalResponses: number }> {
  const safeFormId = encodeURIComponent(formId.trim());

  const [formRes, responsesRes, existingRows] = await Promise.all([
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    fetch(`https://forms.googleapis.com/v1/forms/${safeFormId}/responses`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    readSheetRows(accessToken, spreadsheetId, sheetTitle),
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

  const existingIds = new Set(existingRows.map((row) => row.referenceId));
  const responses: any[] = responsesJson.responses || [];
  const newRows: string[][] = [];

  for (const resp of responses) {
    const respId: string = resp.responseId;
    if (!respId || existingIds.has(respId)) continue;

    const answersByTitle = new Map<string, string>();
    const answers = resp.answers || {};
    for (const [qId, ansObj] of Object.entries<any>(answers)) {
      const title = questionTitleById.get(qId) || qId;
      const textList: string[] =
        ansObj?.textAnswers?.answers?.map((a: any) => a.value).filter(Boolean) || [];
      answersByTitle.set(title, textList.join(', '));
    }

    newRows.push([
      resp.lastSubmittedTime || new Date().toISOString(),
      respId,
      answersByTitle.get('Full Name') || '',
      answersByTitle.get('Email Address') || '',
      answersByTitle.get('Phone Number') || '',
      answersByTitle.get('City & State / Province') || '',
      answersByTitle.get('Preferred Schedule Availability') || '',
      answersByTitle.get('Venues You Are Interested In Evaluating') || '',
      answersByTitle.get('Desired Assignments per Week') || '',
      answersByTitle.get('Prior Customer Service or Evaluation Experience') || '',
      'Google Form',
    ]);
  }

  if (newRows.length > 0) {
    const safeId = encodeURIComponent(spreadsheetId.trim());
    const safeRange = encodeURIComponent(`'${sheetTitle}'!A:K`);
    const appendRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${safeId}/values/${safeRange}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: newRows }),
      }
    );
    if (!appendRes.ok) {
      throw new Error(await parseGoogleError(appendRes));
    }
  }

  return {
    syncedCount: newRows.length,
    totalResponses: responses.length,
  };
}

export async function connectExistingGoogleSheet(
  accessToken: string,
  rawIdOrUrl: string
): Promise<CreatedGoogleSheet> {
  const match = rawIdOrUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const spreadsheetId = (match ? match[1] : rawIdOrUrl).trim();
  if (!spreadsheetId) {
    throw new Error('Enter a valid Google Sheet URL or ID.');
  }

  const safeId = encodeURIComponent(spreadsheetId);
  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${safeId}?fields=spreadsheetId,spreadsheetUrl,sheets.properties.title`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!metaRes.ok) {
    throw new Error(await parseGoogleError(metaRes));
  }

  const data = await metaRes.json();
  const sheetTitle = data.sheets?.[0]?.properties?.title;
  if (!sheetTitle) {
    throw new Error('Could not locate a tab in that Google Sheet.');
  }

  return {
    spreadsheetId: data.spreadsheetId,
    spreadsheetUrl: data.spreadsheetUrl,
    sheetTitle,
  };
}
