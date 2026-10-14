import { useEffect, useState } from 'react'
import { useStoryStore } from './stores/storyStore'
import { useStoryTicker } from './phone/useTicker'
import { dispatch } from './story/engine'
import PhoneShell from './phone/PhoneShell'
import IntroPage from './pages/IntroPage'
import EndPage from './pages/EndPage'
import BadEndPage from './pages/BadEndPage'
import TestBadEndPage from './pages/TestBadEndPage'
import GenshinEggPage from './pages/GenshinEggPage'
import TakeoutEggPage from './pages/TakeoutEggPage'
import { F } from './story/flags'

export default function App() {
  const started = useStoryStore((s) => s.started)
  const ended = useStoryStore((s) => s.flags.includes(F.gameEnded))
  const badEnded = useStoryStore((s) => s.flags.includes(F.badEnded))
  const testFailed = useStoryStore((s) => s.flags.includes(F.testFailed))
  const eggGenshin = useStoryStore((s) => s.flags.includes(F.eggGenshin))
  const eggTakeout = useStoryStore((s) => s.flags.includes(F.eggTakeout))
  useStoryTicker()

  // 直达真结局「预览」：?end=1 直接展示真结局页，且不写入存档（仅本次会话生效）
  const [previewEnding] = useState(() => !!new URLSearchParams(window.location.search).get('end'))
  const effectiveStarted = started || previewEnding
  const effectiveEnded = ended || previewEnding

  useEffect(() => {
    if (started) dispatch({ type: 'gameStart', payload: {} })
  }, [started])

  useEffect(() => {
    document.title = effectiveEnded
      ? '完结撒花 · 莉娜去哪儿了'
      : badEnded
        ? '团灭之夜 · 莉娜去哪儿了'
        : '莉娜去哪儿了 · 线上跑团失联事件'
  }, [effectiveEnded, badEnded])

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-night-1 to-night-2 noise-bg flex items-center justify-center p-0 md:p-6">
      {!effectiveStarted ? (
        <IntroPage />
      ) : eggGenshin ? (
        <GenshinEggPage />
      ) : eggTakeout ? (
        <TakeoutEggPage />
      ) : effectiveEnded ? (
        <EndPage />
      ) : testFailed ? (
        <TestBadEndPage />
      ) : badEnded ? (
        <BadEndPage />
      ) : (
        <PhoneShell />
      )}
    </div>
  )
}
