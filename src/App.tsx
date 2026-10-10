import { useEffect } from 'react'
import { useStoryStore } from './stores/storyStore'
import { useStoryTicker } from './phone/useTicker'
import { dispatch } from './story/engine'
import PhoneShell from './phone/PhoneShell'
import IntroPage from './pages/IntroPage'
import EndPage from './pages/EndPage'
import { F } from './story/flags'

export default function App() {
  const started = useStoryStore((s) => s.started)
  const ended = useStoryStore((s) => s.flags.includes(F.gameEnded))
  useStoryTicker()

  useEffect(() => {
    if (started) dispatch({ type: 'gameStart', payload: {} })
  }, [started])

  useEffect(() => {
    document.title = ended ? '完结撒花 · 莉娜去哪儿了' : '莉娜去哪儿了 · 线上跑团失联事件'
  }, [ended])

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-night-1 to-night-2 noise-bg flex items-center justify-center p-0 md:p-6">
      {!started ? <IntroPage /> : ended ? <EndPage /> : <PhoneShell />}
    </div>
  )
}
