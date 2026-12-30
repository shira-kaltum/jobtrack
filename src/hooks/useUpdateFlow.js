import { useEffect, useRef, useState } from 'react'
import { applyUpdate } from '../data/applications.js'
import { detectUpdate } from '../utils/detectUpdate.js'

const LOADING_MS = 1200

/**
 * The "paste a message → detect → approve" flow, shared by the update page and the update window.
 * Steps: compose → loading → suggestion, or error when no company was found.
 * In "suggestion", result.toStage is null when the text says nothing about the stage:
 * the suggestion then shows "לא הצלחנו להבין מה השתנה" and a manual stage choice.
 *
 * app: the application, when it is already known (the window on an application page).
 */
export function useUpdateFlow({ app = null } = {}) {
  const [channel, setChannel] = useState('whatsapp')
  const [text, setText] = useState('')
  const [step, setStep] = useState('compose') // compose | loading | suggestion | error | pick (switching the application)
  const [result, setResult] = useState(null)
  const [sent, setSent] = useState('') // the whole message that was checked (with the email header lines)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // DUMMY "AI": a short wait, then simple text rules (utils/detectUpdate.js).
  // An empty or too-short text is also "detected": it ends in the manual choice, not in a made-up stage.
  // header: extra lines checked with the text, e.g. the email's "מאת" and "נושא".
  // body: another text instead of the text box (what a file "says", in the demo)
  function detect(header = '', body = null) {
    const message = [header.trim(), (body ?? text).trim()].filter(Boolean).join('\n')
    setSent(message)
    setStep('loading')
    timer.current = setTimeout(() => {
      const found = detectUpdate(message, app)
      if (found.app) {
        setResult(found)
        setStep('suggestion')
      } else {
        setStep('error')
      }
    }, LOADING_MS)
  }

  // After "no company found": the user picks the application herself
  function pick(pickedApp) {
    setResult({ ...detectUpdate(sent, pickedApp), pickedManually: true })
    setStep('suggestion')
  }

  // Saves the approved suggestion (in memory only – no backend yet)
  function save({ app: target, toStage, when }) {
    const isEvent = toStage === 'interview' || toStage === 'screening'
    applyUpdate(target.id, {
      stage: toStage,
      channel,
      text: sent,
      event:
        isEvent && when?.date && when?.time
          ? { type: toStage, at: when.date.toISOString(), location: when.place ?? '' }
          : undefined,
    })
  }

  return {
    channel,
    setChannel,
    text,
    setText,
    sent,
    step,
    result,
    loading: step === 'loading',
    detect,
    pick,
    save,
    backToCompose: () => setStep('compose'),
    changeApp: () => setStep('pick'),
    backToSuggestion: () => setStep('suggestion'),
  }
}
