import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://cfxevujmhkmhzeinyrnt.supabase.co";
const supabaseAnonKey = "sb_publishable_G0uo-pYPOaDxj8AnojmW4w_Jg1v8ilQ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);