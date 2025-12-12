const SUPABASE_REST_API_URL =
  "https://ehcxukwutqntbpfvqpoe.supabase.co/rest/v1";

const getUrl = (path: string) => `${SUPABASE_REST_API_URL}${path}`;

/**
 * Send GET request to given URL, with provided `options`.
 */
export function getJson<T>(
  url: string,
  { ...options }: RequestInit = {}
): Promise<T> {
  return fetch(getUrl(url), {
    ...options,
    headers: {
      ...options.headers,
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
  }).then((response: Response) => parseResponse<T>(response));
}

/**
 * Send POST request to given URL, with provided body and options.
 */
export const postJson = <T>(
  url: string,
  body = {},
  options: RequestInit = {}
): Promise<T> => {
  const { headers, ...fetchOptions } = options;

  const reqHeaders = {
    "Content-Type": "application/json",
    apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    Prefer: "return=representation, resolution=merge-duplicates",
  };

  return fetch(getUrl(url), {
    method: "POST",
    ...fetchOptions,
    body: JSON.stringify(body),
    headers: { ...headers, ...reqHeaders },
  }).then((rawResponse) => parseResponse<T>(rawResponse));
};

export function parseResponse<T>(response: Response): Promise<T> {
  return new Promise((resolve, reject) => {
    const emptyResponse = {} as T;
    try {
      if (response.status === 204) {
        resolve(emptyResponse);
        return;
      }

      const isHTTPSuccessStatus =
        response.status >= 200 && response.status < 400;
      const responseData = response.json();

      if (isHTTPSuccessStatus) {
        resolve(responseData);
      } else {
        reject(responseData);
      }
    } catch (error) {
      reject(error);
    }
  });
}
