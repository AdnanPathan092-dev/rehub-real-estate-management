
import React, { useEffect, useRef, useState } from 'react';
import { propertyApi } from '../services/api';
import {
  MessageCircle,
  Mic,
  Square,
  Volume2,
  Send,
  Loader2,
  X,
} from 'lucide-react';

// Simple intent detection for demo
function detectIntent(text: string) {
  const t = text.toLowerCase();

  if (/(how many|count|number of)/.test(t)) {
    return 'count';
  }

  if (/list|show|approved/.test(t)) {
    return 'list_approved';
  }

  if (/property\s+#?([a-zA-Z0-9]+)/.test(t)) {
    return 'get_by_id';
  }

  if (/search|find/.test(t)) {
    return 'search';
  }

  return 'chat';
}

// Gemini API configuration
const GEMINI_API_KEY = (import.meta as any).env
  .VITE_GEMINI_API_KEY as string | undefined;

const ChatbotWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; text: string }[]
  >([]);

  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef<any>(null);

  const supportsSTT =
    typeof window !== 'undefined' &&
    ('webkitSpeechRecognition' in window ||
      'SpeechRecognition' in window);

  const supportsTTS =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window;

  // Initialize speech recognition
  useEffect(() => {
    if (!supportsSTT) return;

    const SpeechRecognition: any =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;

      setQuery(text);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [supportsSTT]);

  // Convert text into speech
  const speak = (text: string) => {
    if (!supportsTTS) return;

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  // Send prompt to Gemini
  const runGemini = async (prompt: string): Promise<string> => {
    if (!GEMINI_API_KEY) {
      return 'Gemini API key is not configured. Please configure it in your backend environment.';
    }

    const url =
      `https://generativelanguage.googleapis.com/v1beta/models/` +
      `gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const body = {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      if (response.status === 404) {
        return 'Gemini returned a 404 error. Please check the model name and API key permissions.';
      }

      throw new Error(`Gemini error ${response.status}`);
    }

    const data = await response.json();

    const responseText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'No response received from Gemini.';

    return responseText;
  };

  // Handle chatbot messages
  const handleSend = async () => {
    const q = query.trim();

    if (!q || loading) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: 'user',
        text: q,
      },
    ]);

    setQuery('');
    setLoading(true);

    try {
      const intent = detectIntent(q);
      let answer = '';

      if (intent === 'count') {
        const lower = q.toLowerCase();

        if (/(approved|public|listed)/.test(lower)) {
          const approved = await propertyApi.getApprovedCount();

          answer = `There are currently ${approved} approved properties.`;
        } else {
          const total = await propertyApi.getTotalCount();

          answer = `There are currently ${total} properties in the database.`;
        }
      } else if (intent === 'list_approved') {
        const items = await propertyApi.getAllProperties();

        const top = items
          .slice(0, 5)
          .map(
            (property) =>
              `#${property.id}: ${property.title} • ` +
              `${property.city}, ${property.state} • ` +
              `$${Number(property.price).toLocaleString()}`
          )
          .join('\n');

        answer = items.length
          ? `Here are the available properties:\n${top}\nYou can ask: "Show property #<id>"`
          : 'No properties found.';
      } else if (intent === 'get_by_id') {
        const match = q
          .toLowerCase()
          .match(/property\s+#?([a-zA-Z0-9]+)/);

        const id = match ? match[1] : '';

        if (id) {
          try {
            const property = await propertyApi.getPropertyById(id);

            answer =
              `Property #${property.id}: ${property.title}\n` +
              `${property.address}, ${property.city}, ` +
              `${property.state} ${property.zipCode}\n` +
              `Price: $${Number(property.price).toLocaleString()}\n` +
              `Status: ${property.status}\n` +
              `Type: ${property.propertyType}`;
          } catch {
            answer = `I could not find property #${id}.`;
          }
        } else {
          answer =
            'Please specify a property ID, for example: "Show property #7".';
        }
      } else if (intent === 'search') {
        const items = await propertyApi.searchProperties({
          keyword: q,
        });

        if (items.length > 0) {
          const top = items
            .slice(0, 5)
            .map(
              (property) =>
                `#${property.id}: ${property.title} • ` +
                `${property.city}, ${property.state} • ` +
                `$${Number(property.price).toLocaleString()}`
            )
            .join('\n');

          answer = `Search results:\n${top}`;
        } else {
          answer = 'No results matched your search.';
        }
      } else {
        answer = await runGemini(
          `You are a real estate assistant for our application. ` +
          `Answer briefly and helpfully.\nQuestion: ${q}`
        );
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: 'assistant',
          text: answer,
        },
      ]);

      speak(answer);
    } catch (error: any) {
      const errorMessage =
        error?.message || 'Something went wrong. Please try again.';

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: 'assistant',
          text: errorMessage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Start or stop speech recognition
  const toggleListening = () => {
    if (!supportsSTT) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    try {
      setListening(true);
      recognitionRef.current?.start();
    } catch {
      setListening(false);
    }
  };

  // Stop text-to-speech
  const stopSpeech = () => {
    if (supportsTTS) {
      window.speechSynthesis.cancel();
    }
  };

  return (
    <>
      {/* Floating chatbot toggle button */}
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-primary-600 p-4 text-white shadow-lg hover:bg-primary-700"
        aria-label="Open AI Chatbot"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>

      {/* Chatbot window */}
      {open && (
        <div className="fixed bottom-20 right-5 z-50 w-96 max-w-[90vw] overflow-hidden rounded-xl border bg-white shadow-2xl">
          {/* Header */}
          <div className="border-b px-4 py-3 font-semibold">
            AI Assistant
          </div>

          {/* Messages */}
          <div className="max-h-80 space-y-3 overflow-auto p-4 text-sm">
            {messages.length === 0 && (
              <div className="text-gray-500">
                Ask me to list properties, show a property by ID, or search
                by keyword or city.
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={
                  message.role === 'user'
                    ? 'text-right'
                    : 'text-left'
                }
              >
                <div
                  className={`inline-block whitespace-pre-line rounded-lg px-3 py-2 ${
                    message.role === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center text-sm text-gray-500">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Thinking...
              </div>
            )}
          </div>

          {/* Message input */}
          <div className="flex items-center gap-2 border-t p-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleSend();
                }
              }}
              className="input-field min-w-0 flex-1"
              placeholder="Type your message..."
              disabled={loading}
            />

            <button
              type="button"
              onClick={handleSend}
              disabled={loading || !query.trim()}
              className="btn-primary px-3 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleListening}
              className={`rounded px-2 py-2 ${
                listening
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-700'
              }`}
              aria-label={listening ? 'Stop voice input' : 'Start voice input'}
              title={listening ? 'Stop listening' : 'Start voice input'}
            >
              {listening ? (
                <Square className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={stopSpeech}
              className="rounded bg-gray-100 px-2 py-2 text-gray-700"
              aria-label="Stop speech"
              title="Stop speech"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
