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
  /** 10 位虚拟手机号（避免与现实 11 位手机号撞号） */
  phone?: string
  /** 微鸟号（微信 ID），玩家自己的为 dm_xu */
  wechatId?: string
}

export const CHAR: Record<string, Character> = {
  me: { id: 'me', name: '许温泽', nickname: '雷克萨', color: '#5B8FF9', abbr: '许', phone: '1392847105', wechatId: 'dm_xu' },
  lina: { id: 'lina', name: '莉娜', nickname: '孤独的根号十三', color: '#7C3AED', abbr: '莉', hasMoments: true, phone: '1564820391' },
  tutu: { id: 'tutu', name: '兔兔', nickname: 'Augety', color: '#F59E0B', abbr: '兔', hasMoments: true, phone: '1873625049' },
  nailong: { id: 'nailong', name: '奶龙', nickname: '我才是奶龙', color: '#10AEFF', abbr: '奶', phone: '1339704612' },
  dandan: { id: 'dandan', name: '丹丹', nickname: '我是奶龙', color: '#EC4899', abbr: '丹', phone: '1592604738' },
  bobo: { id: 'bobo', name: '菠菠', nickname: '为国发电', color: '#22C55E', abbr: '菠', phone: '1764052938' },
  rider: { id: 'rider', name: '骑手小王', nickname: '骑手小王', color: '#FF7043', abbr: '骑', phone: '1528390647' },
  ylservice: { id: 'ylservice', name: '音浪专属客服', nickname: '音浪专属客服', color: '#C9962E', abbr: '客', phone: '1983746205' },
  official: { id: 'official', name: '音浪科技生活号', nickname: '音浪科技生活号', color: '#3370FF', abbr: '音' },
  10086: { id: '10086', name: '10086', nickname: '10086', color: '#4CAF50', abbr: 'M' },
  system: { id: 'system', name: '系统', nickname: '系统', color: '#888888', abbr: '' },
}

/** 会话展示名 */
export const CONV_NAME: Record<string, string> = {
  group: '堕入阿弗纳斯',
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
  rider: '1528390647',
  ylservice: '音浪APP',
  10086: '官方',
}

/** 消息发送者在该会话中的展示名 */
export function senderName(conv: string, from: string) {
  if (from === 'me') return '许温泽'
  if (conv === 'group') return CHAR[from]?.name ?? from
  return CHAR[from]?.name ?? CONV_NAME[from] ?? from
}

/** 把任意姓名/昵称解析为角色的备注名（name）；找不到则原样返回 */
const NAME_MAP = new Map<string, string>()
const NICK_MAP = new Map<string, string>()
for (const c of Object.values(CHAR)) {
  NAME_MAP.set(c.name, c.name)
  NICK_MAP.set(c.nickname, c.name)
}
export function resolveName(s: string): string {
  return NAME_MAP.get(s) ?? NICK_MAP.get(s) ?? s
}
