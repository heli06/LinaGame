import { useEffect } from 'react'
import { useStoryStore } from '../../stores/storyStore'
import { F } from '../../story/flags'

/** 原神彩蛋：安装并打开后白屏加载，随后触发彩蛋结局 */
export default function GenshinApp() {
  useEffect(() => {
    const t = setTimeout(() => {
      useStoryStore.getState().addFlags([F.eggGenshin])
    }, 2200)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-white">
      <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-gray-200 border-t-gray-400" />
      <p className="mt-3 text-[12px] text-gray-400">原神 加载中…</p>
    </div>
  )
}
