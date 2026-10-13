export interface MomentPost {
  id: string
  name: string
  text: string
  media?: string
  time: string
  location?: string
  likes?: string[]
  comments?: { from: string; text: string }[]
}

/** 朋友圈动态（新→旧），关键线索藏于配图 */
export const MOMENTS: MomentPost[] = [
  {
    id: 'lina',
    name: '莉娜',
    text: '谁家小孩把气球丢我家门口了，加班到半夜回家吓我一跳',
    media: 'corridor',
    time: '13小时前',
    location: '杭州',
    likes: ['兔兔', '丹丹'],
    comments: [
      { from: '兔兔', text: '哈哈哈真的好阴间啊' },
      { from: '雷克萨', text: '已纳入梦核素材' },
    ],
  },
  {
    id: 'tutu',
    name: '兔兔',
    text: '每天有每天的快乐 但今天是生日快乐',
    time: '1天前',
    likes: ['雷克萨', '奶龙', '莉娜'],
  },
  {
    id: 'nailong',
    name: '丹丹',
    text: '今夜星光闪闪，我爱你的心满满',
    time: '2天前',
    comments: [
      { from: '奶龙', text: '想你一晚又一晚~' },
      { from: '雷克萨', text: '把爱你的心都装满~' },
      { from: '菠菠', text: '不要在这立法典' },
    ],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '入住新家！楼下就是达美茵披萨，深夜的快乐老家',
    media: 'pizza',
    time: '6天前',
    likes: ['兔兔', '菠菠'],
    comments: [{ from: '兔兔', text: '想吃可可火山馅的了' }],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '搬家第一阶段战报：断舍离失败，纸箱越理越多',
    media: 'boxes',
    time: '3天前',
    location: '杭州',
    likes: ['菠菠'],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '人生第一份工作！',
    media: 'badgeRight',
    time: '2年前',
    likes: ['雷克萨', '兔兔', '奶龙', '丹丹', '菠菠'],
    comments: [{ from: '菠菠', text: '恭喜阁下可以称帝了！' }],
  },
]
