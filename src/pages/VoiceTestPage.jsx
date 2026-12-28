import { useEffect, useRef, useState } from 'react'

export default function VoiceTestPage() {
  const [text, setText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [status, setStatus] = useState('Idle')
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)

  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null

  const isSupported = Boolean(SpeechRecognition)

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const handleStart = () => {
    setError('')

    if (!isSupported) {
      setError(
        'Speech recognition is not supported in this browser. Please try Chrome or Edge, or type manually below.'
      )
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.lang = 'gu-IN'
      recognition.continuous = true
      recognition.interimResults = true

      recognition.onstart = () => {
        setIsListening(true)
        setStatus('Listening (gu-IN)...')
      }

      recognition.onresult = (event) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          setText((prev) => (prev ? `${prev} ${finalTranscript}` : finalTranscript))
        }
      }

      recognition.onerror = (event) => {
        setIsListening(false)
        setStatus('Error')

        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setError(
            'Microphone permission was denied. Please allow microphone access in your browser settings (HTTPS is required on mobile).'
          )
        } else if (event.error === 'no-speech') {
          setError('No speech was detected. Please try speaking again.')
        } else if (event.error === 'network') {
          setError('Network error occurred while using browser speech recognition.')
        } else {
          setError(`Speech recognition error: ${event.error}`)
        }
      }

      recognition.onend = () => {
        setIsListening(false)
        setStatus('Stopped')
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch {
      setIsListening(false)
      setStatus('Error')
      setError('Unable to start microphone. Check browser permissions.')
    }
  }

  const handleStop = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsListening(false)
    setStatus('Stopped')
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 flex items-start justify-center">
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-sm p-5 md:p-6 space-y-4">
        <div>
          <span className="inline-block text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded px-2 py-0.5 mb-2">
            Temporary Feasibility Test
          </span>
          <h1 className="text-xl font-bold text-slate-900">
            Gujarati Voice Typing Test (gu-IN)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Test browser Web Speech API recognition for Gujarati before committing to an implementation.
          </p>
        </div>

        <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded px-3 py-2">
          <strong>Note:</strong> Browser speech recognition may send audio to an external speech service (e.g., Google) depending on your browser.
        </div>

        {!isSupported && (
          <div
            role="alert"
            className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2"
          >
            Web Speech API is not supported in this browser. You can still type Gujarati text manually below.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2"
          >
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleStart}
            disabled={isListening || !isSupported}
            className="px-4 py-2 text-sm font-medium rounded bg-blue-900 text-white hover:bg-blue-950 disabled:opacity-50 cursor-pointer"
          >
            Start Microphone
          </button>

          <button
            type="button"
            onClick={handleStop}
            disabled={!isListening}
            className="px-4 py-2 text-sm font-medium rounded bg-slate-200 text-slate-800 hover:bg-slate-300 disabled:opacity-50 cursor-pointer"
          >
            Stop Microphone
          </button>

          <span className="text-sm font-medium text-slate-700">
            Status:{' '}
            <span className={isListening ? 'text-green-700' : 'text-slate-900'}>
              {status}
            </span>
          </span>
        </div>

        <div>
          <label
            htmlFor="gujarati-text"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Recognized / Manual Gujarati Text
          </label>
          <textarea
            id="gujarati-text"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Speak in Gujarati or type manually here..."
            className="w-full p-3 text-sm border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-blue-900"
          />
        </div>
      </div>
    </div>
  )
}

