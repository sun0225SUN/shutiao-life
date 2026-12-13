import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className='mx-auto my-16 w-full max-w-176 px-4'>
      <h1 className='text-2xl font-semibold'>Welcome to TanStack Start</h1>
      <p className='mt-4'>
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
    </main>
  )
}
