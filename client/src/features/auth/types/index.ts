export interface User {
  id: string;
  email: string;
  user_metadata?: {
    avatar_url?: string;
    full_name?: string;
    [key: string]: any;
  };
}

export interface AuthState {
  user: User | null;
  session: any | null; // Supabase Session type
  isLoading: boolean;
  error: Error | null;
}
