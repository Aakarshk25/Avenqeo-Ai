import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { ArrowUp, Sparkles, MessageSquare, X, Send, Bot, User, CheckCircle2 } from 'lucide-react'

export function ScrollToTopAndAskAI() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'I can answer common questions using preset information from this site. I am not a live AI and do not access account data. What would you like to know?'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)
  const responseTimerRef = useRef(null)

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 280) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }
    window.addEventListener('scroll', checkScroll, { passive: true })
    return () => window.removeEventListener('scroll', checkScroll)
  }, [])

  useEffect(() => {
    if (!dialogOpen) return undefined

    const previouslyFocusedElement = document.activeElement
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setDialogOpen(false)
    }

    inputRef.current?.focus()
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      if (previouslyFocusedElement instanceof HTMLElement) previouslyFocusedElement.focus()
    }
  }, [dialogOpen])

  useEffect(() => () => window.clearTimeout(responseTimerRef.current), [])

  useEffect(() => {
    if (dialogOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }, [messages, dialogOpen, prefersReducedMotion])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    })
  }

  const handleSend = (e) => {
    e?.preventDefault()
    if (!inputValue.trim()) return

    const userText = inputValue.trim()
    if (isTyping) return

    const userMsg = { id: Date.now(), sender: 'user', text: userText }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsTyping(true)

    responseTimerRef.current = window.setTimeout(() => {
      let botReply = 'I can answer common questions about the examples on this site. For details specific to your business, please book a demo with the team.'
      const lower = userText.toLowerCase()
      if (lower.includes('price') || lower.includes('cost') || lower.includes('consult')) {
        botReply = "Our solutions are tailored to your company's operational needs. You can click 'Book a Demo' in the navigation bar to discuss custom scopes with our team."
      } else if (lower.includes('support') || lower.includes('customer')) {
        botReply = 'The site shows illustrative customer-support examples such as classifying requests, drafting responses from approved knowledge and routing cases for human review. They are not connected to a live support account.'
      } else if (lower.includes('human review') || lower.includes('approval')) {
        botReply = 'The examples on this site show review points for sensitive actions and significant decisions. They are illustrative and do not verify deployed approval controls.'
      } else if (lower.includes('security') || lower.includes('privacy') || lower.includes('safe')) {
        botReply = 'I do not have verified details about implemented security controls. The Data Privacy & Security page is a draft; please book a demo to ask the team for current information.'
      } else if (lower.includes('workforce') || lower.includes('hire') || lower.includes('employee')) {
        botReply = 'The site presents four digital-employee role examples: Customer Support, Marketing, Operations and Community. The demonstrations use sample data and do not connect to live accounts.'
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'bot', text: botReply }])
      setIsTyping(false)
      responseTimerRef.current = null
    }, 850)
  }

  const handleDialogKeyDown = (event) => {
    if (event.key !== 'Tab') return

    const focusableElements = event.currentTarget.querySelectorAll('button:not(:disabled), input:not(:disabled)')
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }

  return (
    <>
      {/* Floating Action Button Cluster */}
      <div className="floating-actions-dock" role="group" aria-label="Quick actions">
        {/* Ask AI Button */}
        <motion.button
          type="button"
          className="float-action-btn ask-ai-btn"
          aria-label="Open Avenqeo site assistant"
          aria-haspopup="dialog"
          aria-expanded={dialogOpen}
          title="Open Avenqeo site assistant"
          onClick={() => setDialogOpen((open) => !open)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <span className="btn-ai-glow" />
          <Sparkles className="sparkle-icon" size={17} />
          <span className="ask-ai-label">Ask AI</span>
        </motion.button>

        {/* Scroll To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              className="float-action-btn scroll-top-btn"
              aria-label="Scroll back to top"
              title="Scroll to top"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.6, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 15 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUp size={18} strokeWidth={2.5} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Ask AI Dialogue Box / Modal */}
      <AnimatePresence>
        {dialogOpen && (
          <div className="ai-dialog-backdrop" onClick={() => setDialogOpen(false)}>
            <motion.div
              className="ai-dialog-window"
              role="dialog"
              aria-modal="true"
              aria-label="Avenqeo site assistant"
              onKeyDown={handleDialogKeyDown}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {/* Header */}
              <div className="ai-dialog-header">
                <div className="ai-dialog-branding">
                  <div className="ai-dialog-avatar">
                    <Bot size={18} />
                    <span className="ai-pulse-dot" />
                  </div>
                  <div>
                    <h3 className="ai-dialog-title">
                      AVENQEO <span>Site Guide</span>
                    </h3>
                    <span className="ai-dialog-subtitle">Preset answers · No live AI connection</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="ai-dialog-close"
                  onClick={() => setDialogOpen(false)}
                  aria-label="Close dialog"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Status / Quick Tags */}
              <div className="ai-dialog-chips">
                <span className="ai-chip">Preset information</span>
                <span className="ai-chip">Illustrative examples</span>
                <span className="ai-chip">No live account access</span>
              </div>

              {/* Chat Message Body */}
              <div className="ai-dialog-body" role="log" aria-live="polite" aria-relevant="additions">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`ai-message-row ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
                  >
                    <div className="ai-message-avatar">
                      {msg.sender === 'user' ? <User size={13} /> : <Bot size={13} />}
                    </div>
                    <div className="ai-message-bubble">
                      <p>{msg.text}</p>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="ai-message-row is-bot">
                    <div className="ai-message-avatar">
                      <Bot size={13} />
                    </div>
                    <div className="ai-message-bubble typing-bubble">
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Suggested Questions */}
              <div className="ai-quick-questions">
                <button
                  type="button"
                  className="quick-q-btn"
                  onClick={() => {
                    setInputValue('What AI employees do you offer?')
                  }}
                >
                  Workforce capabilities
                </button>
                <button
                  type="button"
                  className="quick-q-btn"
                  onClick={() => {
                    setInputValue('How does responsible human review work?')
                  }}
                >
                  Governance & approvals
                </button>
                <button
                  type="button"
                  className="quick-q-btn"
                  onClick={() => {
                    setInputValue('How can I book a consultation?')
                  }}
                >
                  Book consultation
                </button>
              </div>

              {/* Input Form */}
              <form className="ai-dialog-input-bar" onSubmit={handleSend}>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Ask anything about our AI workforce..."
                  aria-label="Ask the Avenqeo site assistant"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <button
                  type="submit"
                  className="ai-send-btn"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send query"
                >
                  <Send size={15} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
