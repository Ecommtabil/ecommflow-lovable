import { supabase } from '@/integrations/supabase/client';
export async function entrar(_previous,fd){const {error}=await supabase.auth.signInWithPassword({email:String(fd.get('usuario')||''),password:String(fd.get('senha')||'')});if(error)return {erro:'E-mail ou senha inválidos.'};window.location.assign('/dashboard');return {};}
