// Spark! account settings.
// Paste your Supabase Project URL and publishable key below (Supabase dashboard > Project Settings > API Keys).
// The publishable key starts sb_publishable_. Older projects show an "anon public" key instead; that works too.
// Both values are safe to publish: the key only allows what your row level security rules allow.
// NEVER put a secret here: no secret / service_role key, no Stripe secret key, no Anthropic API key.
// Leave both empty and Spark runs without accounts (the old testing behaviour).
// Filled in for Matt's Supabase project (London).
window.SPARK_CONFIG = {
  supabaseUrl: 'https://xerfmojhjggtnkiaxtha.supabase.co',
  supabaseAnonKey: 'sb_publishable_6M14827Xnn_5PjckB2EX6w__2QOOt34'
};
