import { useCallback, useEffect, useRef, useState } from 'react';
import { HttpError, httpRequest, HttpMethod, QueryParams } from './httpClient';

type UseApiConfig<TBody = unknown, TResponse = unknown> = {
  endpoint: string;
  method?: HttpMethod;
  query?: QueryParams;
  body?: TBody;
  headers?: Record<string, string>;
  baseUrl?: string;
  immediate?: boolean;
  deps?: readonly unknown[];
  onSuccess?: (data: TResponse) => void;
  onError?: (error: Error | HttpError) => void;
};

type ExecuteOverride<TBody> = Partial<
  Pick<UseApiConfig<TBody, unknown>, 'endpoint' | 'method' | 'query' | 'body' | 'headers' | 'baseUrl'>
>;

type UseApiState<TResponse> = {
  data: TResponse | null;
  loading: boolean;
  error: Error | HttpError | null;
};

export function useApi<TResponse = unknown, TBody = unknown>(
  config: UseApiConfig<TBody, TResponse>
) {
  const {
    endpoint,
    method = 'GET',
    query,
    body,
    headers,
    baseUrl,
    immediate = false,
    deps = [],
    onSuccess,
    onError,
  } = config;

  const abortRef = useRef<AbortController | null>(null);
  const [state, setState] = useState<UseApiState<TResponse>>({
    data: null,
    loading: false,
    error: null,
  });

  const cancel = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
  }, []);

  const execute = useCallback(
    async (override?: ExecuteOverride<TBody>) => {
      cancel();
      const controller = new AbortController();
      abortRef.current = controller;

      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const result = await httpRequest<TResponse, TBody>({
          endpoint: override?.endpoint ?? endpoint,
          method: override?.method ?? method,
          query: override?.query ?? query,
          body: (override?.body as TBody | undefined) ?? body,
          headers: override?.headers ?? headers,
          baseUrl: override?.baseUrl ?? baseUrl,
          signal: controller.signal,
        });

        setState({ data: result, loading: false, error: null });
        onSuccess?.(result);
        return result;
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return null;
        }

        const normalizedError = err as Error | HttpError;
        setState((prev) => ({ ...prev, loading: false, error: normalizedError }));
        onError?.(normalizedError);
        throw normalizedError;
      } finally {
        abortRef.current = null;
      }
    },
    [cancel, endpoint, method, query, body, headers, baseUrl, onSuccess, onError]
  );

  useEffect(() => cancel, [cancel]);

  useEffect(() => {
    if (!immediate) {
      return;
    }

    void execute();
  }, [immediate, execute, ...deps]);

  return {
    ...state,
    execute,
    cancel,
    refetch: execute,
  };
}
