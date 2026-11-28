import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  CalendarClock,
  MessageSquareText,
  ShieldCheck,
  Users,
  Megaphone,
  Workflow,
  UsersRound,
  Network,
  Target,
  Clock,
  ChartNoAxesCombined,
  Sparkles,
} from 'lucide-react'
import ConnectedIntelligenceDemo from '../components/ConnectedIntelligenceDemo'
import ResponsibleAIEcosystem from '../components/ResponsibleAIEcosystem'

const challenges = [
  {
    id: 'repetitive',
    number: '01',
    title: 'Missed Enquiries',
    text: 'New requests wait while teams work through the queue.',
    problem: 'Enquiries arrive through inboxes, forms and chat, and busy queues can leave people waiting.',
    difficulty: 'Manual sorting makes urgent requests easy to overlook.',
    detail: 'An AI employee can group enquiries, surface priority requests and draft the next response for review.',
    metric: 'Unanswered requests',
  },
  {
    id: 'disconnected',
    number: '02',
    title: 'Delayed Follow-ups',
    text: 'Handoffs across teams make next steps easy to miss.',
    problem: 'Customer and operational requests stall while context moves between email, CRM and internal teams.',
    difficulty: 'Ownership and context are lost between tools and handoffs.',
    detail: 'An AI employee can keep request status visible and route the next step to the right owner.',
    metric: 'Slow handoffs',
  },
  {
    id: 'capacity',
    number: '03',
    title: 'Manual Reporting',
    text: 'Teams assemble updates from several tools by hand.',
    problem: 'People spend time gathering status from inboxes, spreadsheets and business systems.',
    difficulty: 'Hours spent compiling updates leave less time for exceptions and analysis.',
    detail: 'An AI employee can gather approved inputs and prepare a review-ready summary.',
    metric: 'Manual status updates',
  },
  {
    id: 'focus',
    number: '04',
    title: 'Inconsistent Campaigns',
    text: 'Campaign output varies between channels and teams.',
    problem: 'Campaign plans, content drafts and approvals can drift as work passes between people.',
    difficulty: 'Disconnected briefs and review cycles make messaging inconsistent.',
    detail: 'Marketing AI can organise campaign themes and draft channel content from approved briefs for review.',
    metric: 'Scattered campaign work',
  },
]

const agents = [
  {
    id: 'customer-support',
    number: '01',
    name: 'Customer Support AI',
    category: 'Customer experience and service',
    shortSummary: 'Handles customer conversations with context, consistency and speed.',
    description: 'Designed to manage customer conversations, understand intent and coordinate service workflows with approved knowledge sources.',
    capabilities: ['Answer support enquiries using approved knowledge', 'Classify requests and detect urgency', 'Retrieve account and order context', 'Draft responses and escalate when needed'],
    task: 'Customer reports “I need a refund on my order placed last week.”',
    reasoning: ['Identify the customer and order context', 'Check refund policy and account history', 'Draft a policy-based response', 'Escalate when compensation exceeds policy'],
    progress: ['Intent matched', 'Order verified', 'Policy check', 'Response drafted'],
    outcome: 'The refund request is resolved within policy and the customer receives a clear follow-up with a status timeline.',
    accent: 'support',
    tone: '#36b9ea',
    demo: {
      label: 'Approval queue',
      status: 'Awaiting review',
      steps: ['Inbox triage', 'Context retrieved', 'Response drafted', 'Human check'],
    },
  },
  {
    id: 'marketing',
    number: '02',
    name: 'Marketing AI',
    category: 'Marketing strategy and campaign coordination',
    shortSummary: 'Turns campaign objectives into content plans, ideas and reporting.',
    description: 'Supports marketing teams with research, content preparation, campaign planning and performance reporting using approved inputs.',
    capabilities: ['Research market and competitor signals', 'Generate campaign concepts and messaging', 'Prepare social content calendar drafts', 'Summarise performance trends for review'],
    task: 'Launch a regional campaign for a new AI productivity feature.',
    reasoning: ['Review campaign objectives and audience inputs', 'Build campaign themes and content pillars', 'Draft social copy and content calendar', 'Prepare an approval-ready summary'],
    progress: ['Audience brief', 'Campaign themes', 'Content drafts', 'Approval review'],
    outcome: 'The campaign concept is ready for review with messaging, pillars and draft content mapped across channels.',
    accent: 'marketing',
    tone: '#8976eb',
    demo: {
      label: 'Campaign routing',
      status: 'Awaiting approval',
      steps: ['Audience brief', 'Asset plan', 'Draft content', 'Human sign-off'],
    },
  },
  {
    id: 'operations',
    number: '03',
    name: 'Operations AI',
    category: 'Operations management and execution',
    shortSummary: 'Coordinates recurring tasks, deadlines and workflow steps across teams.',
    description: 'Organises operational requests, monitors shared workflows and keeps responsibilities visible across business activity.',
    capabilities: ['Track pending requests and deadlines', 'Coordinate service workflows', 'Organise documentation and tasks', 'Flag issues and route them appropriately'],
    task: 'A vendor onboarding request is waiting on four approvals before launch.',
    reasoning: ['Map the request to the right workflow', 'Check dependencies and documentation', 'Create a task owner plan', 'Track blockers and escalate exceptions'],
    progress: ['Request logged', 'Workflow checks', 'Approvals pending', 'Launch summary'],
    outcome: 'The onboarding timeline is structured, missing approvals are surfaced and the next owners are clearly assigned.',
    accent: 'operations',
    tone: '#56cfb5',
    demo: {
      label: 'Operational flow',
      status: 'Processing',
      steps: ['Request intake', 'Dependency check', 'Assigned workflow', 'Launch recap'],
    },
  },
  {
    id: 'community',
    number: '04',
    name: 'Community AI',
    category: 'Community engagement and coordination',
    shortSummary: 'Organises community conversations and routes shared feedback.',
    description: 'Supports community teams by moderating approved conversations, identifying recurring themes and coordinating timely responses.',
    capabilities: ['Monitor community conversations', 'Classify feedback and emerging themes', 'Prepare context-aware responses', 'Route sensitive issues for human review'],
    task: 'A product community thread contains repeated questions about a new feature.',
    reasoning: ['Review community posts and shared context', 'Identify recurring questions and sentiment', 'Prepare approved response guidance', 'Route priority issues to community leaders'],
    progress: ['Conversations grouped', 'Themes identified', 'Guidance prepared', 'Issues routed'],
    outcome: 'Community themes are summarised and priority questions are routed with clear, consistent response guidance.',
    accent: 'community',
    tone: '#6685ed',
    demo: {
      label: 'Community workflow',
      status: 'Ready for review',
      steps: ['Thread review', 'Theme grouping', 'Response drafted', 'Community follow-up'],
    },
  },
]

const workflowStages = ['Understand', 'Decide', 'Execute', 'Report']

const challengeStyles = {
  repetitive: { color: '#238bd0', background: '#e1f3ff', icon: MessageSquareText },
  disconnected: { color: '#5e7ee2', background: '#e8efff', icon: Clock },
  capacity: { color: '#27a98c', background: '#ddf7ef', icon: ChartNoAxesCombined },
  focus: { color: '#8976eb', background: '#eeeaff', icon: Target },
}

function AgentRoleIcon({ agent, size = 14 }) {
  const Icon =
    agent.id === 'customer-support' ? MessageSquareText :
    agent.id === 'marketing' ? Megaphone :
    agent.id === 'operations' ? Workflow :
    UsersRound

  return <Icon size={size} aria-hidden="true" />
}

const industries = [
  { name: 'Healthcare', emoji: '🏥', description: 'Coordinate patient-facing service workflows while supporting approved operational processes.' },
  { name: 'Retail and E-commerce', emoji: '🛍️', description: 'Manage support volume, fulfilment updates and campaign coordination across teams.' },
  { name: 'Education', emoji: '🎓', description: 'Assist with admissions, department requests and student support administration.' },
  { name: 'Real Estate', emoji: '🏠', description: 'Organise buyer communications, workflow coordination and document handling.' },
]

const integrationTypes = [
  'Communication and Email Applications',
  'CRM and Sales Platforms',
  'Community and Engagement Platforms',
  'Business Management Software',
  'Data Warehouses and Analytics',
  'Productivity and Collaboration Applications',
]

const ecosystemNodes = ['Supported AI assistants', ...integrationTypes]
const integrationAccents = ['#6685ed', '#238bd0', '#5e7ee2', '#27a98c', '#36b9ea', '#56cfb5', '#8976eb']
const ecosystemBenefits = [
  {
    title: 'Connect across your stack',
    description: 'Coordinate supported AI assistants and business systems through available APIs and MCP connections.',
    icon: Network,
  },
  {
    title: 'Move real work forward',
    description: 'Route requests into prepared actions, drafts and updates that fit your team’s workflows.',
    icon: Workflow,
  },
  {
    title: 'Keep people in control',
    description: 'Use permissions, approval gates and activity records to keep human oversight in the loop.',
    icon: ShieldCheck,
  },
]

function SectionLabel({ children }) {
  return <span className="section-label">{children}</span>
}

function HeroDashboard() {
  const [cyclePosition, setCyclePosition] = useState(0)
  const dashboardRef = useRef(null)
  const isInView = useInView(dashboardRef, { once: false, amount: 0.2 })
  const prefersReducedMotion = useReducedMotion()
  const activeIndex = Math.floor(cyclePosition / workflowStages.length)
  const progressStep = cyclePosition % workflowStages.length

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return

    const timer = window.setInterval(() => {
      setCyclePosition((position) => (position + 1) % (agents.length * workflowStages.length))
    }, 1500)
    return () => window.clearInterval(timer)
  }, [isInView, prefersReducedMotion])

  const handleDashboardPointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5
    const rotateX = Math.max(-1.5, Math.min(1.5, -relativeY * 3))
    const rotateY = -2 + Math.max(-1.5, Math.min(1.5, relativeX * 3))

    event.currentTarget.style.setProperty('--dashboard-rotate-x', `${rotateX}deg`)
    event.currentTarget.style.setProperty('--dashboard-rotate-y', `${rotateY}deg`)
  }

  const resetDashboardPointer = (event) => {
    event.currentTarget.style.setProperty('--dashboard-rotate-x', '0deg')
    event.currentTarget.style.setProperty('--dashboard-rotate-y', '-2deg')
  }

  const activeAgent = agents[activeIndex]

  return (
    <motion.div
      ref={dashboardRef}
      className="hero-dashboard"
      onPointerMove={handleDashboardPointerMove}
      onPointerLeave={resetDashboardPointer}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
    >
      <div className="dashboard-shell" style={{ '--role-accent': activeAgent.tone }}>
        <div className="dashboard-header">
          <div className="dashboard-header-label">
            <span className="status-pill status-pill-live">Illustrative workflow</span>
            <span className="dashboard-title">AVENQEO AI</span>
          </div>
        </div>

        <div className="dashboard-overview">
          <div className="overview-card overview-primary">
            <span className="panel-kicker">WORKFORCE</span>
            <strong>{agents.length} specialised employees</strong>
            <div className="mini-bars">
              <span className="mini-bar active" />
              <span className="mini-bar" />
              <span className="mini-bar" />
              <span className="mini-bar" />
            </div>
          </div>

          <div className={`overview-card overview-activity overview-activity--${activeAgent.id}`}>
            <div className="tiny-row">
              <span className="tiny-dot" />
              <span>{activeAgent.name}</span>
            </div>
            <div className="tiny-row">
              <span className="tiny-dot muted" />
              <span>{activeAgent.demo.label}</span>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="employee-stack">
            {agents.map((agent, index) => (
              <div
                key={agent.id}
                className={`employee-row employee-row--${agent.id} ${index === activeIndex ? 'is-active' : ''}`}
                style={{ '--role-accent': agent.tone }}
              >
                <span className="employee-bullet">
                  <AgentRoleIcon agent={agent} size={12} />
                </span>
                <div>
                  <strong>{agent.name}</strong>
                  <small>{index === activeIndex ? workflowStages[progressStep] : 'Ready'}</small>
                </div>
                {index === activeIndex && <span className="employee-state-dot" aria-hidden="true" />}
              </div>
            ))}
          </div>

          <div className="task-panel">
            <div className="panel-header-row">
              <span>Incoming task</span>
              <span className="chip chip-info">{activeAgent.number}</span>
            </div>
            <p className="task-desc-animated">{activeAgent.task}</p>

            <div className="progress-list">
              {activeAgent.reasoning.map((step, index) => (
                <div
                  key={step}
                  className={`progress-item ${
                    index < progressStep ? 'done' : index === progressStep ? 'is-current' : ''
                  }`}
                >
                  <span className="step-circle">{index + 1}</span>
                  <span className="step-label">{step}</span>
                  {index === progressStep && <span className="step-pulse-beacon" aria-hidden="true" />}
                </div>
              ))}
            </div>
            <div className="task-progress" aria-label={`Workflow ${progressStep + 1} of 4`}>
              <span style={{ width: `${((progressStep + 1) / 4) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="result-panel">
          <div className="panel-header-row">
            <span>Outcome</span>
            <span className="approval-status"><ShieldCheck size={13} /> Human review</span>
          </div>
          <p>{activeAgent.outcome}</p>
        </div>
      </div>
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 }
            }
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
            }}
          >
            <SectionLabel>THE NEXT ERA OF WORK IS HERE.</SectionLabel>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
            }}
          >
            Your next best hire
            <br className="desktop-break" />
            {' '}might not be <span className="hero-highlight">human.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
            }}
          >
            Meet a new generation of intelligent digital employees. Designed to take on business responsibilities, execute workflows and work alongside the people who move your organisation forward.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
            }}
          >
            <a className="button button-primary hero-primary-btn" href="#workforce">
              Explore the AI Workforce <ArrowRight size={16} className="btn-arrow-icon" />
            </a>
          </motion.div>

          <motion.p
            className="hero-tagline"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.6 } }
            }}
          >
            <span className="hero-tagline-item">
              <span className="hero-tagline-icon"><UsersRound size={15} aria-hidden="true" /></span>
              Four specialised roles.
            </span>
            <span className="hero-tagline-divider" aria-hidden="true" />
            <span className="hero-tagline-item">
              <span className="hero-tagline-icon"><Sparkles size={15} aria-hidden="true" /></span>
              Endless possibilities.
            </span>
            <span className="hero-tagline-divider" aria-hidden="true" />
            <span className="hero-tagline-item">
              <span className="hero-tagline-icon"><Target size={15} aria-hidden="true" /></span>
              One intelligent direction.
            </span>
          </motion.p>
        </motion.div>

        <HeroDashboard />
      </div>

      <div className="hero-bottomline container" aria-hidden="true">
        <span>INTELLIGENT WORKFORCE</span>
      </div>
    </section>
  )
}

function PhilosophyVisual() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="philosophy-visual" role="img" aria-label="Human teams and AI employees coordinate work toward shared outcomes">
      {/* Background Orbital Rings with smooth breathing & rotation */}
      <div className="philosophy-orbit orbit-one" />
      <div className="philosophy-orbit orbit-two" />
      <div className="philosophy-orbit orbit-three" />

      {/* SVG Connected Collaboration Arcs & Flowing Signal Particles */}
      <svg className="philosophy-flow-svg" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="flowGradHuman" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#6366F1" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="flowGradAI" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#4F46E5" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.18" />
          </linearGradient>
          <radialGradient id="signalGlow" r="50%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base connection paths between Human Team -> Shared Outcomes and AI Employees -> Shared Outcomes */}
        <path
          id="pathHumanToOutcome"
          d="M 100 80 Q 140 180, 200 230"
          fill="none"
          stroke="url(#flowGradHuman)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          id="pathAIToOutcome"
          d="M 300 80 Q 260 180, 200 230"
          fill="none"
          stroke="url(#flowGradAI)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 120 70 Q 200 40, 280 70"
          fill="none"
          stroke="rgba(99, 102, 241, 0.24)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />

        {/* Dynamic traveling signals across paths (disabled if prefersReducedMotion) */}
        {!prefersReducedMotion && (
          <>
            <circle r="3.5" fill="#3B82F6">
              <animateMotion
                dur="3.8s"
                repeatCount="indefinite"
                path="M 100 80 Q 140 180, 200 230"
              />
            </circle>
            <circle r="3.5" fill="#6366F1">
              <animateMotion
                dur="3.8s"
                begin="1.9s"
                repeatCount="indefinite"
                path="M 300 80 Q 260 180, 200 230"
              />
            </circle>
            <circle r="2.5" fill="#10B981">
              <animateMotion
                dur="4.5s"
                repeatCount="indefinite"
                path="M 120 70 Q 200 40, 280 70"
              />
            </circle>
          </>
        )}
      </svg>

      {/* Human Team Card */}
      <motion.div
        className="philosophy-node philosophy-human"
        initial={{ opacity: 0, x: -24, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        animate={
          prefersReducedMotion
            ? {}
            : {
                y: [0, -6, 0],
                transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
              }
        }
        whileHover={{ scale: 1.04, translateY: -4 }}
      >
        <span className="philosophy-icon">
          <Users size={17} />
        </span>
        <span>
          <strong>Human team</strong>
          <small>Judgement &amp; direction</small>
        </span>
      </motion.div>

      {/* AI Employees Card */}
      <motion.div
        className="philosophy-node philosophy-ai"
        initial={{ opacity: 0, x: 24, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        animate={
          prefersReducedMotion
            ? {}
            : {
                y: [0, 6, 0],
                transition: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
              }
        }
        whileHover={{ scale: 1.04, translateY: -4 }}
      >
        <span className="philosophy-icon">
          <Bot size={17} />
        </span>
        <span>
          <strong>AI employees</strong>
          <small>Workflow coordination</small>
        </span>
      </motion.div>

      {/* Shared Outcomes Pill Badge */}
      <motion.div
        className="philosophy-outcome"
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.06 }}
      >
        <CheckCircle2 size={16} className="outcome-check-icon" />
        <span>Shared outcomes</span>
        <span className="outcome-pulse-ring" aria-hidden="true" />
      </motion.div>
    </div>
  )
}

function BusinessChallenge() {
  const [selectedChallenge, setSelectedChallenge] = useState(challenges[0].id)
  const [rotationReset, setRotationReset] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 })
  const prefersReducedMotion = useReducedMotion()
  const activeChallenge = challenges.find((challenge) => challenge.id === selectedChallenge) || challenges[0]
  const isPaused = isHovered || hasKeyboardFocus

  useEffect(() => {
    if (!isInView || prefersReducedMotion || isPaused) return undefined

    const timer = window.setInterval(() => {
      setSelectedChallenge((activeId) => {
        const activeIndex = challenges.findIndex((challenge) => challenge.id === activeId)
        return challenges[(activeIndex + 1) % challenges.length].id
      })
    }, 9500)

    return () => window.clearInterval(timer)
  }, [isInView, isPaused, prefersReducedMotion, rotationReset])

  const selectChallenge = (challengeId) => {
    setSelectedChallenge(challengeId)
    setRotationReset((current) => current + 1)
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setHasKeyboardFocus(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="section challenge-section"
      id="solutions"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDownCapture={() => setHasKeyboardFocus(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setHasKeyboardFocus(true)
      }}
      onBlurCapture={handleBlur}
    >
      <div className="container">
        <SectionLabel>THE BUSINESS CHALLENGE</SectionLabel>
        <motion.div
          className="section-heading challenge-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <h2>Businesses are growing. Work is growing faster.</h2>
          <p>
            As businesses expand, responsibilities multiply across customer service, marketing, community engagement and operations. The challenge is not just volume — it is the complexity of coordinating work across teams and systems.
          </p>
        </motion.div>

        <div className="challenge-layout">
          <div className="challenge-selector" role="group" aria-label="Select a business challenge">
            {challenges.map((challenge, index) => (
              <motion.button
                key={challenge.id}
                type="button"
                className={`challenge-option ${challenge.id === selectedChallenge ? 'is-selected' : ''}`}
                style={{ '--challenge-accent': challengeStyles[challenge.id].color }}
                aria-pressed={challenge.id === selectedChallenge}
                onClick={() => selectChallenge(challenge.id)}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
              >
                <span
                  className="option-number"
                  style={{
                    '--challenge-icon': challengeStyles[challenge.id].color,
                    background: challengeStyles[challenge.id].background,
                  }}
                  aria-hidden="true"
                >
                  {React.createElement(challengeStyles[challenge.id].icon, {
                    size: 27,
                    strokeWidth: 2.2,
                  })}
                </span>
                <div>
                  <strong>{challenge.title}</strong>
                  <small>{challenge.text}</small>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeChallenge.id}
              className="challenge-visual"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="challenge-demo-heading">
                <span className="panel-kicker">{activeChallenge.metric}</span>
                <h3>{activeChallenge.title}</h3>
              </div>
              <div className="challenge-demo-grid">
                <div className="challenge-demo-item">
                  <span className="demo-item-label">
                    <span className="challenge-detail-icon"><Clock size={16} strokeWidth={2.2} /></span>
                    The challenge
                  </span>
                  <p>{activeChallenge.problem}</p>
                </div>
                <div className="challenge-demo-item">
                  <span className="demo-item-label">
                    <span className="challenge-detail-icon chart-icon"><ChartNoAxesCombined size={16} strokeWidth={2.2} /></span>
                    Where work gets stuck
                  </span>
                  <p>{activeChallenge.difficulty}</p>
                </div>
                <div className="challenge-demo-item challenge-demo-assist">
                  <span className="demo-item-label">
                    <span className="challenge-detail-icon sparkles-icon"><Sparkles size={16} strokeWidth={2.2} /></span>
                    How an AI employee can help
                  </span>
                  <p>{activeChallenge.detail}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Section 1: Philosophy & Human + AI Collaboration */}
        <div className="philosophy-panel" id="about">
          <motion.div
            className="philosophy-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
            >
              <SectionLabel>THE AVENQEO PHILOSOPHY</SectionLabel>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
              }}
            >
              Don&apos;t just automate tasks. Rethink the workforce.
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
              }}
            >
              People and intelligent digital employees can work together to move organisations forward. AI should expand human capability, not represent a blanket replacement for people.
            </motion.p>
          </motion.div>

          <PhilosophyVisual />
        </div>
      </div>
    </section>
  )
}

function WorkforceSelector() {
  const [activeId, setActiveId] = useState(agents[0].id)
  const activeAgent = agents.find((agent) => agent.id === activeId) || agents[0]
  const { hash } = useLocation()

  useEffect(() => {
    const requestedAgent = hash.slice(1)
    if (agents.some((agent) => agent.id === requestedAgent)) {
      setActiveId(requestedAgent)
    }
  }, [hash])

  return (
    <section className="section workforce-section" id="workforce">
      <div className="container">
        <SectionLabel>MEET THE WORKFORCE</SectionLabel>
        <motion.div
          className="section-heading workforce-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2>Four specialised employees. One intelligent workforce.</h2>
          <p>
            Each employee is designed around a distinct business function so teams can expand capacity without losing clarity, control or context.
          </p>
        </motion.div>

        <div className="workforce-layout">
          <div className="employee-list" role="group" aria-label="Choose an AI employee">
            {agents.map((agent, idx) => (
              <motion.button
                key={agent.id}
                id={agent.id}
                type="button"
                className={`employee-tab ${agent.id === activeId ? 'is-selected' : ''}`}
                style={{ '--role-accent': agent.tone }}
                aria-pressed={agent.id === activeId}
                onClick={() => setActiveId(agent.id)}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="employee-number">
                  <AgentRoleIcon agent={agent} size={14} />
                </span>
                <div className="employee-tab-copy">
                  <strong>{agent.name}</strong>
                  <small>{agent.category}</small>
                </div>
                <ChevronRight size={16} />
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeAgent.id}
              className="employee-detail"
              style={{ '--role-accent': activeAgent.tone }}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className="detail-topline">
                <span className="detail-tag">{activeAgent.number}</span>
                <span className="detail-status">Operational focus</span>
              </div>

              <h3>{activeAgent.name}</h3>
              <p>{activeAgent.description}</p>

              <div className="detail-grid">
                <div className="detail-stack">
                  <span className="mini-label">Key capabilities</span>
                  <motion.ul
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.08 }
                      }
                    }}
                  >
                    {activeAgent.capabilities.map((capability) => (
                      <motion.li
                        key={capability}
                        variants={{
                          hidden: { opacity: 0, x: -8 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
                        }}
                      >
                        {capability}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
                <div className="detail-stack">
                  <span className="mini-label">Example workflow</span>
                  <motion.ul
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.08, delayChildren: 0.1 }
                      }
                    }}
                  >
                    {activeAgent.reasoning.map((step) => (
                      <motion.li
                        key={step}
                        variants={{
                          hidden: { opacity: 0, x: -8 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
                        }}
                      >
                        {step}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function ProductDemo() {
  const [activeId, setActiveId] = useState(agents[0].id)
  const [demoStep, setDemoStep] = useState(0)
  const demoRef = useRef(null)
  const isDemoInView = useInView(demoRef, { once: false, amount: 0.12 })
  const prefersReducedMotion = useReducedMotion()

  const activeAgent = agents.find((agent) => agent.id === activeId) || agents[0]

  useEffect(() => {
    if (!isDemoInView || prefersReducedMotion) return undefined

    const timer = window.setInterval(() => {
      setDemoStep((current) => (current + 1) % Math.max(activeAgent.demo.steps.length, 1))
    }, 1400)
    return () => window.clearInterval(timer)
  }, [activeId, activeAgent.demo.steps.length, isDemoInView, prefersReducedMotion])

  useEffect(() => {
    setDemoStep(0)
  }, [activeId])

  return (
    <section className="section product-section" id="product-experience">
      <div className="container">
        <SectionLabel>EXAMPLE WORKFLOWS</SectionLabel>
        <motion.div
          className="section-heading product-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2>See an AI employee prepare work for review.</h2>
          <p>
            Explore illustrative examples across the four roles. Each shows how a request can become prepared work and a human-ready outcome; these are not live connected systems.
          </p>
        </motion.div>

        <motion.div
          ref={demoRef}
          className="product-demo"
          style={{ '--role-accent': activeAgent.tone }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="demo-tabs" role="group" aria-label="AI employee demos">
            {agents.map((agent) => (
              <button
                key={agent.id}
                type="button"
                className={`demo-tab ${agent.id === activeId ? 'is-active' : ''}`}
                style={{ '--role-accent': agent.tone }}
                aria-pressed={agent.id === activeId}
                onClick={() => setActiveId(agent.id)}
              >
                <span className={`tab-dot ${agent.accent}`} />
                {agent.name}
              </button>
            ))}
          </div>

          <div className="demo-surface">
            <div className="demo-header">
              <div>
                <p className="demo-kicker">Illustrative product demonstration — not a live connected system.</p>
                <h3>{activeAgent.name}</h3>
              </div>
            </div>

            <div className="demo-grid">
              <div className="demo-panel conversation-panel">
                <div className="panel-header-row">
                  <span>Inbox</span>
                  <span className="chip chip-neutral">{activeAgent.number}</span>
                </div>
                <div className="message-list">
                  <div className="message-card incoming">
                    <strong>Incoming request</strong>
                    <p>{activeAgent.task}</p>
                  </div>
                  <div className="message-card ai">
                    <strong>AI response</strong>
                    <p>{activeAgent.shortSummary}</p>
                  </div>
                </div>
              </div>

              <div className="demo-panel workflow-panel">
                <div className="panel-header-row">
                  <span>Current workflow</span>
                  <span className="chip chip-info">{activeAgent.demo.label}</span>
                </div>
                <div className="workflow-track">
                  {activeAgent.demo.steps.map((step, index) => (
                    <div
                      key={step}
                      className={`workflow-marker ${index <= demoStep ? 'is-active' : ''} ${
                        index < demoStep ? 'is-complete' : index === demoStep ? 'is-current' : ''
                      }`}
                    >
                      <span>{index + 1}</span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="demo-lower-row">
              <div className="demo-panel status-panel">
                <div className="panel-header-row">
                  <span>Progress</span>
                  <span className="chip chip-success">{activeAgent.demo.status}</span>
                </div>
                <div className="status-stack">
                  {activeAgent.progress.map((item, index) => (
                    <div
                      key={item}
                      className={`status-item ${index <= demoStep ? 'done' : ''} ${
                        index === demoStep ? 'is-current' : ''
                      }`}
                    >
                      <span className="status-bullet" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="demo-panel outcome-panel">
                <div className="panel-header-row">
                  <span>Outcome</span>
                  <span className="chip chip-warning">Human review</span>
                </div>
                <p>{activeAgent.outcome}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, amount: 0.4 })
  const [workflowStep, setWorkflowStep] = useState(1)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!inView || prefersReducedMotion) return undefined

    const delay = workflowStep === 5 ? 1800 : 850
    const timer = window.setTimeout(() => {
      setWorkflowStep((step) => (step >= 5 ? 1 : step + 1))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [inView, workflowStep, prefersReducedMotion])

  return (
    <section className="section execution-section" id="how-it-works" ref={ref}>
      <div className="container">
        <SectionLabel>HOW IT WORKS</SectionLabel>
        <motion.div
          className="section-heading execution-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2>From incoming request to review-ready result.</h2>
          <p>
            AI employees understand the request, decide what action fits, execute within approved permissions and report a clear outcome for human review.
          </p>
        </motion.div>
        <div className="workflow-demo">
          <motion.div
            className="workflow-task-card"
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.35 }}
          >
            <span className="workflow-card-label"><MessageSquareText size={14} /> Incoming request</span>
            <strong>Prepare a response to a customer request</strong>
            <small>Support AI · Request #2048</small>
          </motion.div>
          <div className="workflow-main" style={{ '--workflow-progress': `${workflowStep >= 5 ? 100 : Math.max(0, ((workflowStep - 1) / 3) * 100)}%` }}>
            <div className="workflow-stage-list">
              {workflowStages.map((stage, index) => (
                <div
                  className={`workflow-stage ${workflowStep >= index + 1 ? 'is-active' : ''} ${
                    workflowStep > index + 1 ? 'is-complete' : workflowStep === index + 1 ? 'is-current' : ''
                  }`}
                  key={stage}
                >
                  <span className="stage-dot">{workflowStep > index + 1 ? <CheckCircle2 size={14} /> : index + 1}</span>
                  <span className="stage-name">{stage}</span>
                </div>
              ))}
            </div>
            <div className="workflow-progress-track" aria-hidden="true">
              <span className="workflow-progress-fill" />
              <span className="workflow-progress-indicator" />
            </div>
          </div>
          <div className="workflow-result-slot">
            <AnimatePresence mode="wait">
              {workflowStep >= 5 && (
                <motion.div
                  className="workflow-result-card"
                  initial={{ opacity: 0, x: 10, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="result-check"><CheckCircle2 size={18} /></span>
                  <span><strong>Completed outcome</strong><small>Draft prepared for human review</small></span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="section industries-section" id="industries">
      <div className="container">
        <SectionLabel>INDUSTRY APPLICATIONS</SectionLabel>
        <div className="section-heading">
          <h2>Intelligence shouldn&apos;t belong to just one industry.</h2>
          <p>
            Every organisation has distinct work patterns, service expectations and process pressures. AVENQEO AI is designed to support a wide range of business environments, with the right guardrails and workflows in place.
          </p>
        </div>

        <div className="industry-grid">
          {industries.map((industry, index) => (
            <motion.article
              key={industry.name}
              className="industry-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <span className="card-number industry-emoji" aria-hidden="true">{industry.emoji}</span>
              <h3>{industry.name}</h3>
              <p>{industry.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function EcosystemHub() {
  const containerRef = useRef(null)
  const hubRef = useRef(null)
  const pillRefs = useRef([])
  const [activeCycleIndex, setActiveCycleIndex] = useState(0)
  const [lines, setLines] = useState([])
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(containerRef, { once: false, amount: 0.12 })

  const updateConnectorCoordinates = () => {
    if (!containerRef.current || !hubRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const hubRect = hubRef.current.getBoundingClientRect()

    const hubCenterX = hubRect.left + hubRect.width / 2 - containerRect.left
    const hubCenterY = hubRect.top + hubRect.height / 2 - containerRect.top

    const computedLines = pillRefs.current.map((pillEl) => {
      if (!pillEl) return { x1: hubCenterX, y1: hubCenterY, x2: hubCenterX, y2: hubCenterY }
      const pillRect = pillEl.getBoundingClientRect()
      const pillCenterX = pillRect.left + pillRect.width / 2 - containerRect.left
      const pillCenterY = pillRect.top + pillRect.height / 2 - containerRect.top

      return {
        x1: hubCenterX,
        y1: hubCenterY,
        x2: pillCenterX,
        y2: pillCenterY,
      }
    })

    setLines(computedLines)
  }

  useEffect(() => {
    updateConnectorCoordinates()

    const handleResize = () => {
      updateConnectorCoordinates()
    }
    window.addEventListener('resize', handleResize)

    let resizeObserver
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateConnectorCoordinates()
      })
      resizeObserver.observe(containerRef.current)
      if (hubRef.current) resizeObserver.observe(hubRef.current)
      pillRefs.current.forEach((pillEl) => {
        if (pillEl) resizeObserver.observe(pillEl)
      })
    }

    return () => {
      window.removeEventListener('resize', handleResize)
      if (resizeObserver) resizeObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(updateConnectorCoordinates, 80)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return undefined

    const interval = setInterval(() => {
      setActiveCycleIndex((prev) => (prev + 1) % ecosystemNodes.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [isInView, prefersReducedMotion])

  return (
    <div
      ref={containerRef}
      className="integration-diagram"
      role="group"
      aria-label="Illustrative map of supported AI assistants and business application categories"
    >
      {/* SVG Connecting Flow Lines & Signal Pulses (Positioned in background behind Hub & Pills) */}
      <svg
        className="ecosystem-svg-canvas"
        style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 0 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hubGradientBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d2e2f8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d8d8fb" stopOpacity="0.5" />
          </linearGradient>
          <filter id="hubGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {lines.map((line, idx) => {
          const isHighlighted = activeCycleIndex === idx
          return (
            <g key={idx}>
              <line
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke={isHighlighted ? integrationAccents[idx] : 'url(#hubGradientBase)'}
                strokeWidth={isHighlighted ? '2.5' : '1.5'}
                strokeDasharray={isHighlighted ? '6 4' : '4 4'}
                className={isHighlighted ? 'ecosystem-line is-active-line' : 'ecosystem-line'}
                style={{ filter: isHighlighted ? 'url(#hubGlowFilter)' : 'none' }}
              />
              {/* Traveling light pulse along the line */}
              {!prefersReducedMotion && line.x1 !== line.x2 && (
                <circle
                  r={isHighlighted ? '4.5' : '3'}
                  fill={isHighlighted ? integrationAccents[idx] : '#a9bfdc'}
                >
                  <animateMotion
                    dur={isHighlighted ? '1.8s' : '3.6s'}
                    repeatCount="indefinite"
                    path={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
                  />
                </circle>
              )}
            </g>
          )
        })}
      </svg>

      {/* Central Orchestration Core (AVENQEO AI Workforce) cleanly centered */}
      <motion.div
        ref={hubRef}
        className="diagram-node center-node"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={updateConnectorCoordinates}
      >
        <div className="center-node-aura" aria-hidden="true" />
        <span className="hub-top-tag">AVENQEO</span>
        <strong className="hub-core-name">AI Workforce</strong>
        <span className="hub-status-indicator">
          <span className="hub-live-dot" aria-hidden="true" />
          Permission-aware orchestration
        </span>
      </motion.div>

      {ecosystemNodes.map((type, index) => {
        const isSelected = activeCycleIndex === index
        return (
          <motion.div
            key={type}
            ref={(el) => (pillRefs.current[index] = el)}
            className={`diagram-node outer-node node-${index + 1} ${
              isSelected ? 'is-highlighted-pill' : ''
            }`}
            style={{ '--node-accent': integrationAccents[index] }}
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
            onAnimationComplete={updateConnectorCoordinates}
          >
            <span className="node-indicator-dot" />
            <span className="node-text">{type}</span>
          </motion.div>
        )
      })}
    </div>
  )
}

function ConnectedIntelligence() {
  return <ConnectedIntelligenceDemo />
}

function FinalCTA() {
  return (
    <section className="final-cta-section" id="contact">
      <div className="container">
        <motion.div
          className="final-cta-panel"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionLabel>LET&apos;S BUILD WHAT&apos;S NEXT</SectionLabel>
          <h2>The future of your workforce starts with a conversation.</h2>
          <p>Discover how intelligent digital employees could fit into your business.</p>
          <div className="cta-row">
            <Link className="button button-primary" to="/book-a-demo">
              <CalendarClock size={16} /> Book a Demo
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessChallenge />
      <WorkforceSelector />
      <ConnectedIntelligence />
      <HowItWorks />
      <ProductDemo />
      <Industries />
      <ResponsibleAIEcosystem />
      <FinalCTA />
    </>
  )
}
