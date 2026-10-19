import { useEffect, useRef, useState } from 'react'
import { useStoryStore } from './stores/storyStore'
import { usePhoneStore } from './stores/phoneStore'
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
import { isYinlangUnlocked } from './utils/unlock'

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
  // 直达音浪：URL 带口令时跳过开场与前置限制，直接进桌面并把音浪拉起来
  const [unlockYinlang] = useState(isYinlangUnlocked)
  const effectiveStarted = started || previewEnding || unlockYinlang
  // 带直达口令时不看结局/彩蛋状态，直接把手机拉起来
  const effectiveEnded = !unlockYinlang && (ended || previewEnding)

  // 记录挂载瞬间是否已进入游戏：刷新恢复出的 started 不会重复弹初始提示
  const startedAtMount = useRef(started)

  useEffect(() => {
    if (!unlockYinlang) return
    const phone = usePhoneStore.getState()
    phone.install('yinlang')
    phone.openApp('yinlang')
  }, [unlockYinlang])

  useEffect(() => {
    if (started) {
      dispatch({ type: 'gameStart', payload: {} })
      // 仅在本会话里「由未开始 -> 点击开始」时弹，避免刷新后重复提示
      if (!startedAtMount.current) {
        usePhoneStore.getState().showToast('跑团要开始了，先看看群聊吧')
      }
      startedAtMount.current = true
    }
  }, [started])

  useEffect(() => {
    document.title = effectiveEnded
      ? '完结撒花 · 莉娜去哪儿了'
      : badEnded
        ? '团灭之夜 · 莉娜去哪儿了'
        : '莉娜去哪儿了 · 线上跑团失联事件'
  }, [effectiveEnded, badEnded])

  return (
    <div className="min-h-screen w-full bg-night-1 bg-gradient-to-b from-night-1 to-night-2 noise-bg flex items-center justify-center p-0 md:p-6">
      {!effectiveStarted ? (
        <IntroPage />
      ) : unlockYinlang ? (
        <PhoneShell />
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
