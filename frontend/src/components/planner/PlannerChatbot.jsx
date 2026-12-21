import { useRef, useState } from 'react'
import { ArrowDownCircle, Info, RotateCcw, Send, Sparkles, User, Wand2 } from 'lucide-react'
import { processPlannerChatTurn } from '../../services/plannerChatEngine'
import './PlannerChatbot.css'

const STARTER_PROMPTS = [
  'Plan a 5-day Kashmir trip for two people within ₹35,000.',
  'Plan a 4-day Hyderabad heritage & culinary trip for 3 friends.',
  'Create a calm 6-day Kerala backwaters holiday for a family of 4.',
  'Suggest 3 days in Coorg with mountain views and coffee trails.',
]

const INITIAL_ASSISTANT_MSG = {
  id: 'msg-welcome',
  role: 'assistant',
  text: 'Tell me your destination, trip length, group size, budget in INR, or pace — for example: “Plan a 5-day Kashmir trip for two people within ₹35,000.” I will gather missing preferences and assemble an editable route right below.',
  quickReplies: STARTER_PROMPTS,
}

/**
 * Conversational Trip Customisation Assistant integrated directly into the Trip Planner.
 * Uses local catalog-driven rule parsing cleanly ready for future Django AI backend hookup.
 */
export function PlannerChatbot({
  currentTrip,
  initialDestination = '',
  onApplyGeneratedTrip,
  onScrollToWorkspace,
}) {
  const scrollBodyRef = useRef(null)
  const msgSeqRef = useRef(1)
  const defaultStarters = initialDestination
    ? [
        `Plan a 4-day ${initialDestination} trip for two people within ₹35,000.`,
        `Relaxed 5-day family itinerary in ${initialDestination}.`,
        `3-day heritage & culinary circuit in ${initialDestination}.`,
      ]
    : STARTER_PROMPTS

  const [messages, setMessages] = useState(() => [
    initialDestination
      ? {
          id: 'msg-welcome',
          role: 'assistant',
          text: `Ready to tailor your ${initialDestination} itinerary. Share your days, travellers, INR budget, interests, or pace — or tap a quick starter below.`,
          quickReplies: defaultStarters,
        }
      : INITIAL_ASSISTANT_MSG,
  ])
  const [draft, setDraft] = useState(() =>
    initialDestination ? { destinationLabel: initialDestination, customDestination: initialDestination } : {},
  )
  const [inputValue, setInputValue] = useState('')
  const [thinking, setThinking] = useState(false)

  const submitPrompt = async (promptText) => {
    const clean = String(promptText || inputValue).trim()
    if (!clean || thinking) return

    msgSeqRef.current += 1
    const userMsg = {
      id: `user-${msgSeqRef.current}`,
      role: 'user',
      text: clean,
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setThinking(true)

    try {
      const result = await processPlannerChatTurn(clean, draft, currentTrip)
      setDraft(result.draft || {})

      if (result.trip) {
        onApplyGeneratedTrip?.(result.trip, result.disclaimer, result.draft)
      }

      msgSeqRef.current += 1
      const botMsg = {
        id: `bot-${msgSeqRef.current}`,
        role: 'assistant',
        text: result.assistantMessage,
        itineraryDigest: result.itineraryDigest || null,
        quickReplies: result.quickReplies || [],
        hasLoadedTrip: Boolean(result.trip),
      }
      setMessages((prev) => [...prev, botMsg])

      requestAnimationFrame(() => {
        if (scrollBodyRef.current) {
          scrollBodyRef.current.scrollTop = scrollBodyRef.current.scrollHeight
        }
      })
    } finally {
      setThinking(false)
    }
  }

  const resetConversation = () => {
    setMessages([
      initialDestination
        ? {
            id: 'msg-welcome',
            role: 'assistant',
            text: `Ready to tailor your ${initialDestination} itinerary. Share your days, travellers, INR budget, interests, or pace — or tap a quick starter below.`,
            quickReplies: defaultStarters,
          }
        : INITIAL_ASSISTANT_MSG,
    ])
    setDraft(
      initialDestination ? { destinationLabel: initialDestination, customDestination: initialDestination } : {},
    )
    setInputValue('')
  }

  const collectedSlots = [
    draft.destinationLabel || draft.customDestination,
    draft.durationDays ? `${draft.durationDays} Days` : null,
    draft.travelers ? `${draft.travelers} Traveller${draft.travelers === 1 ? '' : 's'}` : null,
    draft.targetBudgetInr ? `Target ₹${Number(draft.targetBudgetInr).toLocaleString('en-IN')}` : null,
    draft.pace ? `${draft.pace.charAt(0).toUpperCase() + draft.pace.slice(1)} Pace` : null,
  ].filter(Boolean)

  return (
    <section className="tt-chat-planner" aria-label="Conversational trip planning assistant">
      <div className="tt-chat-planner__top">
        <div className="tt-chat-planner__disclosure" role="note">
          <Info size={15} strokeWidth={1.85} aria-hidden="true" />
          <span>
            <strong>Rule-Based Conversational Planner:</strong> Understands trip duration, budgets,
            Indian states, custom towns, and travel interests locally using our destination catalog
            (not connected to an external cloud AI model).
          </span>
        </div>

        <div className="tt-chat-planner__toolbar">
          <div className="tt-chat-slots" aria-label="Collected trip preferences">
            {collectedSlots.length > 0 ? (
              collectedSlots.map((slot) => (
                <span key={slot} className="tt-chat-slot-chip">
                  {slot}
                </span>
              ))
            ) : (
              <span className="tt-chat-slots__empty">Describe your trip below to begin</span>
            )}
          </div>

          <button
            type="button"
            onClick={resetConversation}
            className="tt-chat-reset-btn"
            title="Start a fresh conversation"
          >
            <RotateCcw size={13} strokeWidth={1.85} aria-hidden="true" />
            <span>Reset Chat</span>
          </button>
        </div>
      </div>

      {/* Message Stream */}
      <div ref={scrollBodyRef} className="tt-chat-thread" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`tt-chat-row tt-chat-row--${msg.role === 'user' ? 'user' : 'assistant'}`}
          >
            <div className="tt-chat-avatar" aria-hidden="true">
              {msg.role === 'user' ? <User size={15} /> : <Wand2 size={15} />}
            </div>

            <div className="tt-chat-bubble">
              <p className="tt-chat-bubble__text">{msg.text}</p>

              {msg.itineraryDigest && msg.itineraryDigest.length > 0 && (
                <ul className="tt-chat-digest">
                  {msg.itineraryDigest.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}

              {msg.hasLoadedTrip && onScrollToWorkspace && (
                <button
                  type="button"
                  onClick={onScrollToWorkspace}
                  className="tt-chat-jump-btn"
                >
                  <ArrowDownCircle size={14} strokeWidth={1.85} aria-hidden="true" />
                  <span>Inspect Map, Stop Editor &amp; Budget Breakdown</span>
                </button>
              )}

              {msg.quickReplies && msg.quickReplies.length > 0 && (
                <div className="tt-chat-quick-replies">
                  {msg.quickReplies.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => submitPrompt(suggestion)}
                      className="tt-chat-chip-btn"
                    >
                      <Sparkles size={12} strokeWidth={1.85} aria-hidden="true" />
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {thinking && (
          <div className="tt-chat-row tt-chat-row--assistant">
            <div className="tt-chat-avatar" aria-hidden="true">
              <Wand2 size={15} />
            </div>
            <div className="tt-chat-bubble tt-chat-bubble--typing">
              Composing route stops and estimating costs…
            </div>
          </div>
        )}
      </div>

      {/* Natural Language Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submitPrompt()
        }}
        className="tt-chat-composer"
      >
        <label htmlFor="planner-chat-input" className="tt-sr-only">
          Describe your trip requirements in plain language
        </label>
        <input
          id="planner-chat-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask naturally: “Plan a 5-day Kashmir trip for two people within ₹35,000.”"
          className="tt-chat-composer__input"
          maxLength={280}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || thinking}
          className="tt-btn tt-btn--primary tt-chat-composer__btn"
        >
          <span>Send</span>
          <Send size={14} strokeWidth={1.85} aria-hidden="true" />
        </button>
      </form>
    </section>
  )
}
