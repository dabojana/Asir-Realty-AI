interface PreviewUser {
  name?: string;
}

interface PreviewAuthState {
  user: PreviewUser | null;
  logout: () => Promise<void>;
}

export function useAuthState(): PreviewAuthState {
  return { user: null, logout: async () => undefined };
}
