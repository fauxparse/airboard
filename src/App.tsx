import { useState } from 'react'
import { Button } from '@/components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <section className="w-full max-w-lg space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Airboard</p>
          <h1 className="text-3xl font-semibold tracking-tight">Ready to build.</h1>
          <p className="text-sm leading-6 text-muted-foreground">
            React, TypeScript, Tailwind CSS, and shadcn/ui. Components live in Storybook, with
            Oxlint and Oxfmt handling linting and formatting.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setCount((value) => value + 1)}>Count is {count}</Button>
          <Button variant="outline" onClick={() => setCount(0)}>
            Reset
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Edit <code>src/App.tsx</code> to get started.
        </p>
      </section>
    </main>
  )
}

export default App
