import { useEffect } from 'react'
import { deliver } from '../story/engine'

/** 全局消息泵：定期送达剧情排期中的消息（聊天/短信） */
export function useStoryTicker() {
  useEffect(() => {
    const id = setInterval(deliver, 350)
    return () => clearInterval(id)
  }, [])
}
