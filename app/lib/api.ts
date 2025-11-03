export interface FormSubmissionRequest {
  name: string;
  contactNumber: string;
  customerEmail: string;
  body: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';


async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    cache: 'no-store',
  });

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const body = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message = (isJson ? (body?.message as string) : undefined) || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return body as T;
}

export async function submitForm(data: FormSubmissionRequest): Promise<ApiResponse<any>> {
  return apiRequest<ApiResponse<any>>('https://epicn8n.epicglobal.co.in/webhook/0b97ef1e-b7f0-48e8-a701-dbd5419aeb93', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}


