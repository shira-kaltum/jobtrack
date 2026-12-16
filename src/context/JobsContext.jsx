import { createContext, useContext, useState } from 'react'
import { mockApplications } from '../data/mockData.js'

const JobsContext = createContext(null)

export function JobsProvider({ children }) {
  // נשמר בזיכרון בלבד – מתאפס ברענון
  const [applications, setApplications] = useState(mockApplications)

  const addApplication = (app) => {
    const id = `${Date.now()}`
    const newApp = {
      ...app,
      id,
      events: [{ date: app.appliedDate, channel: 'note', summary: 'הוגשה מועמדות' }],
    }
    setApplications((prev) => [newApp, ...prev])
    return id
  }

  // מוסיף אירוע להיסטוריה ומעדכן שלב אם צריך
  const applyUpdate = (id, { stage, event }) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, stage: stage ?? a.stage, events: [...a.events, event] }
          : a,
      ),
    )
  }

  return (
    <JobsContext.Provider value={{ applications, addApplication, applyUpdate }}>
      {children}
    </JobsContext.Provider>
  )
}

export const useJobs = () => useContext(JobsContext)
