import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vrhsbynwqssfvffjcjqa.supabase.co';
const apiKey = 'sb_publishable_kIXpH07sFuEZVDThigZeQQ_OOhhPueC';
const supabase = createClient(supabaseUrl, apiKey);

export default supabase;
