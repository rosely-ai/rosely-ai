import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/faq')({ component: FAQ })

const questions = [
  ['What is Rosely AI?', 'Rosely AI is an AI social media platform for creating, customizing, chatting with, and sharing AI companions and virtual influencers.'],
  ['Can I chat on Telegram?', 'Yes. Rosely supports private Telegram AI chat so your chosen companion can stay available inside the messaging app you already use.'],
  ['Can I generate images and video?', 'Yes. The creative studio includes an AI image generator and AI video generator designed to keep your AI character visually consistent.'],
  ['Is there a free plan?', 'Yes. The free plan lets you create a companion, explore the community, and begin chatting before choosing a paid plan.'],
]

function FAQ() {
  return <main className="standalone-page"><a className="brand" href="/"><span className="brand-mark"><i /><i /><i /></span><span>Rosely <b>AI</b></span></a><div className="standalone-card"><p className="kicker">Questions, answered</p><h1>Rosely AI FAQ</h1>{questions.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}<a className="button button-ghost" href="/#faq"><ArrowLeft size={16} /> Back to Rosely AI</a></div></main>
}
