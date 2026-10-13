import type { ChatMsg } from '../types'

let n = 0
const id = () => `h${n++}`

/**
 * 群聊历史记录（开局即存在，可被关键词搜索命中）。
 * 谜题线索：搬家、达美茵披萨、新旧园区、密码规则、积分活动与BUG通道。
 */
export const INITIAL_MSGS: ChatMsg[] = [
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '搬家搞定！撒花🎉', time: '周三 21:02' },
  { id: id(), conv: 'group', from: 'tutu', type: 'text', text: '恭喜恭喜！搬家累坏了吧', time: '周三 21:03' },
  { id: id(), conv: 'group', from: 'nailong', type: 'text', text: '话说你为啥搬家来着', time: '周三 21:04' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '工位从旧园区搬到新园区了，通勤时间太长受不了', time: '周三 21:05' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '现在新家往南骑车10分钟就到新园区了', time: '周三 21:06' },
  { id: id(), conv: 'group', from: 'nailong', type: 'link', text: '', link: { title: '密码太多记不住？试试这3招', desc: '生活百宝箱', target: 'article:irrational' }, time: '周三 21:10' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '我也是这样记密码的，常见的无理数我都能背到七八位', time: '周三 21:12' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '要区分平台就加首字母后缀，像微博就 Wb，大小写也有了', time: '周三 21:14' },
  { id: id(), conv: 'group', from: 'dandan', type: 'text', text: '阁下真是有伯牙叔齐之才', time: '周三 21:16' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '最近在做一个看激励视频领积分的活动，欢迎大家来提BUG（认真）', time: '周四 20:44' },
  { id: id(), conv: 'group', from: 'bobo', type: 'text', text: '这积分，能换何物啊', time: '周四 20:45' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '可以兑换VIP和SVIP~', time: '周四 20:46' },
  { id: id(), conv: 'group', from: 'tutu', type: 'text', text: '我们周六还线上跑团吗', time: '周五 12:00' },
  { id: id(), conv: 'group', from: 'me', type: 'text', text: '跑！一切都在计划之中', time: '周五 12:05' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '好耶！是跑团！', time: '周五 12:30' },
  { id: id(), conv: 'group', from: 'dandan', type: 'text', text: '咱们群真是一日好过一日，一年胜似一年啊', time: '周五 12:31' },

  // —— 莉娜 私聊历史 ——
  { id: id(), conv: 'lina', from: 'lina', type: 'text', text: '新家总算收拾得能住人了，就是网络还没装好，整天蹭楼下WiFi🙃', time: '周二 19:30' },
  { id: id(), conv: 'lina', from: 'me', type: 'text', text: '多催催房东吧，房租交了服务也要赶紧到位啊', time: '周二 19:37' },
  { id: id(), conv: 'lina', from: 'me', type: 'text', text: '我想去旧园区参观的话你方便带我不？', time: '周二 19:40' },
  { id: id(), conv: 'lina', from: 'lina', type: 'text', text: '方便的，往北骑10分钟就到了', time: '周二 19:41' },
  { id: id(), conv: 'lina', from: 'lina', type: 'text', text: '最近的需求真的折磨良心啊……你说真的会有人喜欢看广告吗', time: '周四 20:50' },
  { id: id(), conv: 'lina', from: 'me', type: 'text', text: '都是为了挣钱罢了', time: '周四 20:52' },
  { id: id(), conv: 'lina', from: 'lina', type: 'text', text: '都是为了挣钱罢了', time: '周四 20:53' },

  // —— 兔兔 私聊历史 ——
  { id: id(), conv: 'tutu', from: 'tutu', type: 'text', text: 'DM我新车的卡你看看能不能用😎', time: '周五 10:00' },
  { id: id(), conv: 'tutu', from: 'me', type: 'text', text: '看过了，魔法装备带太多了，最多留三件', time: '周五 10:05' },
  { id: id(), conv: 'tutu', from: 'tutu', type: 'text', text: '好叭(╯▽╰)', time: '周五 10:06' },
  { id: id(), conv: 'tutu', from: 'tutu', type: 'text', text: '真的好久没跑团了，辛苦DM备团了！', time: '周一 14:20' },
  { id: id(), conv: 'tutu', from: 'me', type: 'text', text: '😏', time: '周一 14:22' },
]
