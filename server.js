import 'dotenv/config'
import express from 'express'
import OpenAI from 'openai'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, 'dist')))

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

app.post('/translate', async (req, res) => {
  const { text, language } = req.body

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: `Translate the following text to ${language}. Reply with only the translation, nothing else.\n\n"${text}"`
      }
    ]
  })

  const translation = response.choices[0].message.content
  res.json({ translation })
})

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
