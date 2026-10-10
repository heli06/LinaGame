/** 角色档案：群内显示昵称，私聊显示备注名 */

export interface Character {
  id: string
  /** 私聊备注名 */
  name: string
  /** 群内昵称 */
  nickname: string
  /** 头像底色 */
  color: string
  /** 头像文字 */
  abbr: string
  /** 朋友圈可见 */
  hasMoments?: boolean
}

export const CHAR: Record<string, Character> = {
  me: { id: 'me', name: '许温泽', nickname: '许温泽', color: '#5B8FF9', abbr: '许' },
  lina: { id: 'lina', name: '莉娜', nickname: '孤独的根号十三', color: '#7C3AED', abbr: '莉', hasMoments: true },
  tutu: { id: 'tutu', name: '兔兔', nickname: '兔兔', color: '#F59E0B', abbr: '兔', hasMoments: true },
  awei: { id: 'awei', name: '阿伟', nickname: '阿伟不加班', color: '#10AEFF', abbr: '伟' },
  mianmian: { id: 'mianmian', name: '面面', nickname: '面面俱到', color: '#EC4899', abbr: '面' },
  laok: { id: 'laok', name: '老K', nickname: '老K', color: '#22C55E', abbr: 'K' },
  rider: { id: 'rider', name: '骑手小王', nickname: '骑手小王', color: '#FF7043', abbr: '骑' },
  ylservice: { id: 'ylservice', name: '音浪专属客服', nickname: '音浪专属客服', color: '#C9962E', abbr: '客' },
  official: { id: 'official', name: '音浪科技生活号', nickname: '音浪科技生活号', color: '#3370FF', abbr: '音' },
  10086: { id: '10086', name: '10086', nickname: '10086', color: '#4CAF50', abbr: 'M' },
  system: { id: 'system', name: '系统', nickname: '系统', color: '#888888', abbr: '' },
}

/** 会话展示名 */
export const CONV_NAME: Record<string, string> = {
  group: '骰娘保佑我',
  lina: '莉娜',
  tutu: '兔兔',
  official: '音浪科技生活号',
  rider: '骑手小王',
  ylservice: '音浪专属客服',
  10086: '10086',
}

export const CONV_DESC: Record<string, string> = {
  group: '群聊 · 6人',
  lina: '孤独的根号十三',
  tutu: '兔兔',
  official: '服务号',
  rider: '17xxx-尾号8842',
  ylservice: '音浪APP',
  10086: '官方',
}

/** 消息发送者在该会话中的展示名 */
export function senderName(conv: string, from: string) {
  if (from === 'me') return '许温泽'
  if (conv === 'group') return CHAR[from]?.nickname ?? from
  return CHAR[from]?.name ?? CONV_NAME[from] ?? from
}
