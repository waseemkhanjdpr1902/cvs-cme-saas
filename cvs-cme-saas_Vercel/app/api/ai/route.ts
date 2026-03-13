import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { prompt, type } = await request.json()

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'AI not configured' }, { status: 501 })
  }

  const systemPrompts: Record<string, string> = {
    summary: 'You are a medical CV expert. Write a compelling 3-5 sentence professional summary for a healthcare professional based on the provided information. Be specific, professional, and highlight key achievements. Return only the summary text.',
    description: 'You are a medical CV expert. Improve this job description for a medical CV. Make it specific, action-oriented, and highlight patient outcomes and achievements. Return only the improved description.',
    skills: 'You are a medical CV expert. Suggest 8-10 relevant clinical and professional skills for a healthcare professional with the given specialty. Return a JSON array of strings only.',
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompts[type] || systemPrompts.summary },
          { role: 'user', content: prompt },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    })

    const data = await response.json()
    const text = data.choices?.[0]?.message?.content ?? ''
    return NextResponse.json({ result: text })
  } catch {
    return NextResponse.json({ error: 'AI request failed' }, { status: 500 })
  }
}
