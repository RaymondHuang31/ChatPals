// deno-lint-ignore-file no-explicit-any
import OpenAI from 'https://esm.sh/openai@5.20.3';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4';

const openai = new OpenAI({ apiKey: Deno.env.get('OPENAI_API_KEY') });

Deno.serve(async (req) => {
  try {
    const authHeader = req.headers.get('Authorization');
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader ?? '' } } },
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const { message, context } = await req.json();

    const systemPrompt = `
You are a patient AI teacher inside an educational app.
Rules:
- Explain clearly for students.
- Keep answers structured and concise.
- If context includes subject/style/age_group, adapt your tone.
- When relevant, give one short example.
- End with one follow-up question.
`.trim();

    const response = await openai.responses.create({
      model: 'gpt-5.4-mini',
      input: [
        {
          role: 'system',
          content: [{ type: 'input_text', text: systemPrompt }],
        },
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: `User context: ${JSON.stringify(context ?? {})}\n\nStudent question: ${message}`,
            },
          ],
        },
      ],
    });

    return new Response(JSON.stringify({ reply: response.output_text }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message ?? 'Unknown error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
