import { createClient } from 'https://cdn.jsdelivr.net/npm/@neon/neon-js/supabase/+esm';

const client = createClient({
  auth: {
    url: 'https://ep-aged-king-bov3i1mn.neonauth.c-11.us-east-2.aws.neon.tech/neondb/auth'
  },
  dataApi: {
    url: 'https://ep-aged-king-bov3i1mn.apirest.c-11.us-east-2.aws.neon.tech/neondb/rest/v1'
  }
});

const { data: { session } } = await client.auth.getSession();
if (!session) {
  window.location.href = 'login.html';
}
