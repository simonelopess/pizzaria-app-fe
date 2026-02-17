const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

export function getApiURL() {
  return API_URL;
}

interface FetchOptions extends RequestInit {
  token?: string;
  cache?: "force-cache" | "no-store";

  next?: {
    revalidade?: false | 0 | number;
    tags?: string[];
  };
}

export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> {
  const { token, ...fetchoptions } = options;

  const headers: Record<string, string> = {
    ...(fetchoptions.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (!(fetchoptions.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchoptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      error: " Erro HTTP: " + response.status,
    }));
    throw new Error(error.error || "Erro requisição");
  }

  return response.json();
}
