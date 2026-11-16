import { useState } from 'react'
import { BoardWindow } from '@/components/BoardWindow'
import { ControlPanel } from '@/components/ControlPanel'

const App = () => {
  const [session] = useState(() => {
    const supplied = new URLSearchParams(window.location.search).get('board')
    if (supplied) return { role: 'board', id: supplied } as const
    let id = sessionStorage.getItem('airboard-session')
    if (!id) {
      id = crypto.randomUUID()
      sessionStorage.setItem('airboard-session', id)
    }
    return { role: 'control', id } as const
  })

  return session.role === 'board' ? (
    <BoardWindow sessionId={session.id} />
  ) : (
    <ControlPanel sessionId={session.id} />
  )
}

export default App
