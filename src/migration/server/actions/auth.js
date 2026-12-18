import { redirect } from '../navigation.server';
export async function sair(){redirect('/login?sair=1')}
