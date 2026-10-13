/** 剧情引擎核心类型：UI 层上报动作，引擎消费触发器，产出效果 */

export interface MsgLink {
  title: string
  desc: string
  /** 'official' 打开公众号；'article:<id>' 打开文章 */
  target: string
}

export type MsgType = 'text' | 'image' | 'link' | 'system' | 'voice'

export interface ChatMsg {
  id: string
  conv: string
  from: string
  type: MsgType
  text?: string
  /** SVG 素材 key（图片消息） */
  media?: string
  link?: MsgLink
  /** 文本中是否含 @莉娜 需要红色高亮 */
  at?: boolean
  time: string
  /** 关联订单 id（骑手短信用于精确完成对应订单） */
  orderId?: string
}

/** 待推送消息（delay 为相对批次的秒数，模拟真人节奏） */
export interface PendingMsg {
  conv: string
  from: string
  type?: MsgType
  text?: string
  media?: string
  link?: MsgLink
  at?: boolean
  delay: number
}

/** 已排期、等待送达的消息（dueAt 为绝对毫秒，可持久化） */
export interface ScheduledMsg extends Omit<ChatMsg, 'id' | 'time'> {
  id: string
  dueAt: number
}

export type Effect =
  | { kind: 'push'; msgs: PendingMsg[] }
  | { kind: 'sms'; from: string; text: string; delay: number; flag?: string; orderId?: string }
  | { kind: 'flags'; set: string[]; unset?: string[] }
  | { kind: 'install'; app: string }
  | { kind: 'banner'; title: string; body: string }
  | { kind: 'toast'; text: string }
  /** 在音浪APP内客服会话中追加一条客服回复（when：需要已解锁的flag才发送） */
  | { kind: 'feedback'; text: string; when?: string }
  /** 增加某会话未读红点 */
  | { kind: 'badge'; conv: string }
  | { kind: 'testNext' }
  | { kind: 'testReset' }
  /** 记录测试开始时刻的莉娜会话消息数，供坏结局回退时截断清理 */
  | { kind: 'markTest' }
  /** 结局：设置 gameEnded 切换到结局页；delaySec 用于等庆祝消息播完 */
  | { kind: 'end'; delaySec?: number }
  /** 坏结局：设置 badEnded 切换到坏结局页；delaySec 用于等兔兔回报的对话播完 */
  | { kind: 'badEnd'; delaySec?: number }
  /** 记录错误选项时 tutu 会话已有的消息数，供回退时截断清理 */
  | { kind: 'markWrong' }

export interface Trigger {
  id: string
  /** 动作类型，如 openConv / sendMsg / searchChat / searchMap / placeOrder / login / ... */
  on: string
  /** 载荷匹配 */
  match?: (payload: any) => boolean
  /** flag 前置条件 */
  when?: (flags: string[]) => boolean
  effects: Effect[] | ((payload: any) => Effect[])
}

export interface PlayerAction {
  type: string
  payload?: any
}
