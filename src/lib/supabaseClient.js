// ============================================================================
// supabaseClient.js — SWAP TARGET (currently inert).
//
// The demo runs entirely on the in-memory store in dataStore.js (zero network,
// zero live-bug risk). This file documents exactly how to flip to real Supabase
// after signature, WITHOUT touching any module component:
//
//   1. npm install @supabase/supabase-js
//   2. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to a .env file.
//   3. Uncomment the client below.
//   4. In dataStore.js, replace each getter/mutation body with the equivalent
//      supabase.from('<table>').select()/insert()/update() call. Table + column
//      names already match mockData.js 1:1, so this is mechanical.
//
// ⚠️ Do NOT reuse this project for a real client instance — spin up a fresh
//    Supabase project and turn Row Level Security ON before any real data.
// ============================================================================

// import { createClient } from '@supabase/supabase-js'
//
// const url = import.meta.env.VITE_SUPABASE_URL
// const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
// export const supabase = createClient(url, anonKey)

export const supabase = null // demo runs offline on dataStore.js
export const USING_SUPABASE = false
