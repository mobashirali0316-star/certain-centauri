import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';

// A dummy client implementation to prevent runtime page crashes when Supabase is not configured
const dummyClient: any = {
  auth: {
    onAuthStateChange: (callback: any) => {
      // Return a mock unsubscribe function
      setTimeout(() => callback('SIGNED_OUT', null), 0);
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    signInWithPassword: async () => ({ data: {}, error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    signInWithOAuth: async () => ({ data: {}, error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    signUp: async () => ({ data: {}, error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    signOut: async () => ({ error: null }),
    resetPasswordForEmail: async () => ({ error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    updateUser: async () => ({ data: {}, error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
  },
  from: () => ({
    select: () => ({
      order: () => Promise.resolve({ data: [], error: null }),
      eq: () => ({
        single: () => Promise.resolve({ data: null, error: null }),
      }),
    }),
    insert: () => ({
      select: () => ({
        single: () => Promise.resolve({ data: null, error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
      }),
    }),
    update: () => ({
      eq: () => Promise.resolve({ error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    }),
    delete: () => ({
      eq: () => Promise.resolve({ error: new Error('Supabase is not configured. Please add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to your .env file.') }),
    }),
  }),
};

let clientInstance;

if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http')) {
  try {
    clientInstance = createClient(supabaseUrl, supabaseAnonKey);
  } catch (e) {
    console.error('Failed to initialize Supabase client:', e);
    clientInstance = dummyClient;
  }
} else {
  console.warn(
    'Supabase URL or Anon Key is missing or invalid. RentDivider is running in anonymous mode. User accounts will be disabled.'
  );
  clientInstance = dummyClient;
}

export const supabase = clientInstance;
