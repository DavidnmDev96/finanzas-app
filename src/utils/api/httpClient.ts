export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type QueryPrimitive = string | number | boolean | null | undefined;
type QueryValue = QueryPrimitive | QueryPrimitive[];

export type QueryParams = Record<string, QueryValue>;

export type RequestConfig<TBody = unknown> = {
  endpoint: string;
  method?: HttpMethod;
  query?: QueryParams;
  body?: TBody;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  baseUrl?: string;
};

export class HttpError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.data = data;
  }
}

function isFormData(value: unknown): value is FormData {
  return typeof FormData !== 'undefined' && value instanceof FormData;
}

function toQueryString(query?: QueryParams): string {
  if (!query) {
    return '';
  }

  const searchParams = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null) {
          searchParams.append(key, String(item));
        }
      });
      return;
    }

    searchParams.append(key, String(value));
  });

  const result = searchParams.toString();
  return result ? `?${result}` : '';
}

function buildUrl(endpoint: string, query?: QueryParams, baseUrl?: string): string {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const queryString = toQueryString(query);

  if (baseUrl) {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${normalizedBase}${normalizedEndpoint}${queryString}`;
  }

  return `${normalizedEndpoint}${queryString}`;
}

export async function httpRequest<TResponse = unknown, TBody = unknown>(
  config: RequestConfig<TBody>
): Promise<TResponse> {
  const {
    endpoint,
    method = 'GET',
    query,
    body,
    headers,
    signal,
    baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL,
  } = config;

  const url = buildUrl(endpoint, query, baseUrl);
  const upperMethod = method.toUpperCase() as HttpMethod;
  const hasBody = body !== undefined && body !== null && upperMethod !== 'GET';
  const shouldSendJson = hasBody && !isFormData(body);

  const response = await fetch(url, {
    method: upperMethod,
    headers: {
      ...(shouldSendJson ? { 'Content-Type': 'application/json' } : {}),
      ...(headers ?? {}),
    },
    body: hasBody ? (shouldSendJson ? JSON.stringify(body) : (body as BodyInit)) : undefined,
    signal,
  });

  const contentType = response.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');
  const responseData = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw new HttpError(
      `Request failed with status ${response.status}`,
      response.status,
      responseData
    );
  }

  return responseData as TResponse;
}
