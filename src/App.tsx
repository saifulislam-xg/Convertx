import { Toaster } from 'sonner'

import { ConvertWorkspace } from '@/components/ConvertWorkspace'
import { Navbar } from '@/components/Navbar'

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-[#0f0f0f]">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <div className="border-b border-zinc-800/60 bg-gradient-to-b from-violet-950/20 to-transparent px-4 py-10 text-center sm:py-14">
          <h1 className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            ConvertX
          </h1>
          <p className="mt-3 text-sm text-zinc-500 sm:text-base">
            Smart format detection — convert only what makes sense for your file.
          </p>
        </div>
        <ConvertWorkspace />
      </main>
      <footer className="mt-auto border-t border-zinc-800 py-6 text-center">
        <p className="text-sm text-[#888888]">
          © Md Saiful Islam Masud 2026. All rights reserved.
        </p>
      </footer>
      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          classNames: {
            toast:
              'border border-zinc-700 bg-zinc-900 text-zinc-100 shadow-xl',
          },
        }}
      />
    </div>
  )
}

export default App
