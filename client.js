let supabaseUrl = "https://qzygeklhfdzinltvxnkc.supabase.co";
let supabaseKey = "sb_publishable_hIzjCn_dX9Hzi4ymyzBzRg_IaPx1OgF";

const client = supabase.createClient(supabaseUrl, supabaseKey);

export { client };
