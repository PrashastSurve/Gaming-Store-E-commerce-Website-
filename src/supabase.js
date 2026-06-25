import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://trwcdvcmkisnfodvoefs.supabase.co'
const supabaseKey = 'sb_publishable_MsYhrtwevOlpbCB6UfeEgw_grzz_bns'

export const supabase=createClient("https://trwcdvcmkisnfodvoefs.supabase.co","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyd2NkdmNta2lzbmZvZHZvZWZzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MTIzODgzMSwiZXhwIjoyMDk2ODE0ODMxfQ.mNOQqPFd7aVAi3x8IkzOZSrUoPQRE_vbwe43TQ-OIbg")