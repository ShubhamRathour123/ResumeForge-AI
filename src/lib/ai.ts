export async function generateWithOpenAICompatibleApi(prompt: string) {
  const endpoint = process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1';
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return { text: '', error: 'OPENAI_API_KEY is not configured' };
  }

  const response = await fetch(`${endpoint}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.4
    })
  });

  if (!response.ok) {
    return { text: '', error: 'AI provider request failed' };
  }

  const data = await response.json();
  return { text: data.choices?.[0]?.message?.content ?? '', error: null };
}
