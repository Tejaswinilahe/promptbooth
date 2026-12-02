import { motion } from 'framer-motion'

export default function App() {
  return (
    <main className="min-h-screen bg-cream text-ink flex flex-col items-center justify-center gap-6">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold"
      >
        PromptBooth
      </motion.h1>
      <p>strike a pose, share a strip</p>
      <button className="rounded-full bg-brick px-6 py-3 text-white">
        step into the booth
      </button>
    </main>
  )
}