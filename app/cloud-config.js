// Seatsmith cloud settings. Copyright (c) 2026 Tristan James Oliveros. All rights reserved. See LICENSE.
//
// Leave both values empty and Seatsmith works on its own, saving in the browser
// (and in plans/ when you use the local launcher), exactly as before.
//
// To turn on sign-in and online plans, follow supabase/SETUP.md and paste your
// project's two values here. Both are meant to be public: the publishable key
// only allows what the row-level security rules in supabase/schema.sql allow.
// Never paste a secret key (sb_secret_...) or the service_role key here.
window.SEATSMITH_CLOUD = {
  url: "",            // Project URL, e.g. "https://abcdefghijklmnop.supabase.co"
  publishableKey: ""  // Publishable key, starts with "sb_publishable_" (an older "anon" key also works)
};
