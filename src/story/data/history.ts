import type { ChatMsg } from '../types'

let n = 0
const id = () => `h${n++}`

/**
 * 群聊历史记录（开局即存在，可被关键词搜索命中）。
 * 谜题线索：搬家、达美茵披萨、新旧园区、密码规则、积分活动与BUG通道。
 */
export const INITIAL_MSGS: ChatMsg[] = [
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '搬家搞定！撒花🎉 新家楼下就是达美茵披萨（网商路店），以后夜宵不愁了', time: '周三 21:02' },
  { id: id(), conv: 'group', from: 'tutu', type: 'text', text: '恭喜恭喜！搬家累坏了吧', time: '周三 21:03' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '累麻了。搬家的原因嘛……主要是工位从旧园区搬到新园区了，原来那边的通勤要一个多小时，太折磨了', time: '周三 21:05' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '新家位置绝了，就在旧园区和新园区正中间，两边通勤都是20分钟', time: '周三 21:06' },
  { id: id(), conv: 'group', from: 'awei', type: 'text', text: '士别三日当刮目相看，都住上正中间了', time: '周三 21:07' },
  { id: id(), conv: 'group', from: 'awei', type: 'link', text: '', link: { title: '用无理数做密码，安全又浪漫', desc: '极客安全观察', target: 'article:irrational' }, time: '周三 21:10' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '这个密码方案我早就用上了。我的规则：无理数小数位+平台名缩写（首字母大写，第二个小写），比如知乎就加上 Zh', time: '周三 21:12' },
  { id: id(), conv: 'group', from: 'mianmian', type: 'text', text: '不愧是根号十三女士，密码都这么浪漫', time: '周三 21:13' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '补充一句：数字部分长度七八位就够了，再长也记不住', time: '周三 21:14' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '最近在做一个看激励视频领积分的活动，还负责BUG反馈通道，欢迎大家来提BUG（认真）', time: '周四 20:44' },
  { id: id(), conv: 'group', from: 'laok', type: 'text', text: '提BUG有奖吗', time: '周四 20:45' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '有的，精神奖励[微笑]', time: '周四 20:46' },
  { id: id(), conv: 'group', from: 'tutu', type: 'text', text: '下周六线上跑团，DM记得预习规则书！', time: '周五 12:00' },
  { id: id(), conv: 'group', from: 'me', type: 'text', text: '都别催，深渊会准备好的', time: '周五 12:05' },
  { id: id(), conv: 'group', from: 'lina', type: 'text', text: '周六我一定准时！跑团之神在上，迟到就让骰子抛弃我', time: '周五 12:30' },
  { id: id(), conv: 'group', from: 'awei', type: 'text', text: 'flag立下了，大家截图保存', time: '周五 12:31' },
]
