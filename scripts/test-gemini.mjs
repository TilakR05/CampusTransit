// Temporary feasibility test script for Gemini API (Free Tier)
// Usage: node --env-file=.env scripts/test-gemini.mjs

const API_KEY = process.env.GEMINI_API_KEY
const MODEL = 'gemini-3.5-flash-lite'
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

if (!API_KEY) {
  console.error('Error: GEMINI_API_KEY is not set in environment (.env).')
  process.exit(1)
}

const testCases = [
  {
    name: '1. Pure Gujarati (spelling/grammar errors) + bus number & time',
    input:
      'આવતી કાલે સવારે બસ નંબર GJ-05-AB-1234 સુરત થી ૭:૩૦ વાગ્યે ઉપડસે. બધા વિદ્યાર્થીઓ સમયસર આવવુ.',
  },
  {
    name: '2. Mixed Gujarati-English + date, location & bus number',
    input:
      'Notice: 30 Dec ના રોજ Bus No. 12 (Kamrej route) 15 minutes late આવશે. Please wait at Main Gate.',
  },
  {
    name: '3. Route diversion + multiple stops',
    input:
      'આજે સાંજે 5:15 PM ની બસ (GJ-05-CD-5678) Kosamba ને બદલે Kim થઈને જશે. Adajan અને Vesu ના students ને જાણ કરવી.',
  },
  {
    name: '4. Holiday / no-bus notice + date range',
    input:
      '1 Jan થી 3 Jan સુધી university ની બધી bus service બંધ રહેશે. 4 Jan થી regular schedule મુજબ ચાલશે.',
  },
  {
    name: '5. Breakdown & replacement bus + driver/location',
    input:
      'Urgent: Bus 07 (Navsari route) માં technical issue હોવાથી 8:00 AM ની trip માટે Bus 14 આવશે. Pickup point: Bardoli Cross Road.',
  },
]

async function testAnnouncement(testCase) {
  const prompt = `You are a college transport announcement assistant for P P Savani University.
Given the following Gujarati or mixed Gujarati-English announcement:
1. Convert mixed Gujarati-English text into clear, natural Gujarati and correct any Gujarati spelling and grammar mistakes.
2. Preserve all bus numbers, dates, timings, and location/proper names accurately. If accurate transliteration of a proper/location name is uncertain, keep the original name unchanged.
3. Never invent or change any transportation details.
4. Translate the final Gujarati announcement into English.
5. Translate the final Gujarati announcement into Hindi.

Return ONLY valid JSON with keys: "gujarati", "english", "hindi".

Input:
"${testCase.input}"`

  try {
    const response = await fetch(`${ENDPOINT}?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    })

    if (response.status === 401 || response.status === 403) {
      console.error(`[${testCase.name}] Authentication error (${response.status}): Check GEMINI_API_KEY.`)
      return
    }
    if (response.status === 429) {
      console.error(`[${testCase.name}] Quota exceeded (429): Free-tier rate limit reached.`)
      return
    }
    if (!response.ok) {
      const errBody = await response.text()
      console.error(`[${testCase.name}] API error: ${response.status} ${response.statusText}`, errBody)
      return
    }

    const data = await response.json()
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!rawText) {
      console.error(`[${testCase.name}] Empty response from Gemini API.`)
      return
    }

    const parsed = JSON.parse(rawText)
    console.log(`\n=== ${testCase.name} ===`)
    console.log('Input   :', testCase.input)
    console.log('Gujarati:', parsed.gujarati)
    console.log('English :', parsed.english)
    console.log('Hindi   :', parsed.hindi)
  } catch (err) {
    console.error(`[${testCase.name}] Network or parse error:`, err.message)
  }
}

console.log(`Testing Gemini model: ${MODEL}`)
for (const tc of testCases) {
  await testAnnouncement(tc)
}
