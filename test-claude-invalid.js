const CLAUDE_API_KEY = 'sk-ant-api03-invalid-key-here';
const CLAUDE_MODEL = 'claude-3-5-sonnet-20241022';

async function test() {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': CLAUDE_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 10,
      messages: [{ role: 'user', content: 'hello' }]
    })
  });
  const data = await response.json();
  console.log("Status:", response.status);
  console.log("Data:", data);
}

test();
