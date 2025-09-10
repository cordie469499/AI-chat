import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('public')); // public フォルダにフロント側を置く

app.post('/ask', async (req, res) => {
  const { message } = req.body;
  console.log('受信:', message);

  if (!process.env.OPENAI_API_KEY) {
    return res.json({ error: 'OpenAI API Key が設定されていません' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 500,
      }),
    });

    const data = await response.json();
    console.log('OpenAI raw response:', JSON.stringify(data, null, 2));

    const reply = data?.choices?.[0]?.message?.content || 'AIから返答がありません';
    res.json({ reply });

  } catch (err) {
    console.error('AI呼び出しエラー:', err);
    res.json({ error: 'AI呼び出しエラー' });
  }
});

const port = 3000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));