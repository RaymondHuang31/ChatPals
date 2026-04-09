import { supabase } from '@/lib/supabase';

export async function askTeacher(message: string, context?: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke('chat', {
    body: {
      message,
      context,
    },
  });

  if (error) {
    throw error;
  }

  return data?.reply as string;
}
