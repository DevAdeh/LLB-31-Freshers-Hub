import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const client = createClient(
  'https://ep-aged-king-bov3i1mn.apirest.c-11.us-east-2.aws.neon.tech/neondb/rest/v1',
  'public-anon-key',
  {
    auth: {
      storageKey: 'neon-auth-token',
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);

const { data: { session } } = await client.auth.getSession();
if (!session) {
  window.location.href = 'login.html';
}
