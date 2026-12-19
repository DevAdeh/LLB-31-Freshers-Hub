import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabase = createClient(
  'https://ovvabxczsxtilsaojlxa.supabase.co',
  'sb_publishable_DVn_320ebEwZkOMLUmiDqA_GXL8mVR5'
);

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.href = 'login.html';
} else {
  document.body.classList.add('authed');
}
