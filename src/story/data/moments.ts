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
    id: 'nailong',
    name: '奶龙',
    text: '新手办到货！',
    time: '32分钟前',
    likes: ['丹丹', '菠菠', '雷克萨'],
    comments: [{ from: '丹丹', text: '你还是那么喜欢伊蕾娜' }],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '谁家小孩把气球丢我家门口了，加班到半夜回家吓我一跳',
    media: 'linaDoor',
    time: '13小时前',
    location: '杭州',
    likes: ['兔兔', '丹丹'],
    comments: [
      { from: '兔兔', text: '哈哈哈真的好阴间啊' },
      { from: '雷克萨', text: '已纳入梦核素材' },
    ],
  },
  {
    id: 'me',
    name: '雷克萨',
    text: '桌游已经初具规模了',
    media: 'boardgame',
    time: '4小时前',
    location: '杭州',
    likes: ['兔兔', '奶龙', '莉娜'],
    comments: [{ from: '兔兔', text: '你好，分我一点' }],
  },
  {
    id: 'tutu',
    name: '兔兔',
    text: '每天有每天的快乐 但今天是生日快乐',
    time: '1天前',
    likes: ['雷克萨', '奶龙', '莉娜'],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '本来挺喜欢这个靠窗的工位，现在多了个奇怪黄色不明雕塑是何意味啊',
    media: 'linaWindow',
    time: '1天前',
    likes: ['奶龙', '丹丹'],
    comments: [
      { from: '奶龙', text: '贵司是想吃律师函了' },
      { from: '丹丹', text: '贵司是想吃律师函了' }
    ],
  },
  {
    id: 'bobo',
    name: '菠菠',
    text: '我从未见过如此厚颜无耻之人！',
    time: '2小时前',
    likes: ['奶龙', '丹丹'],
    comments: [
      { from: '雷克萨', text: '菠菠又受什么委屈了' },
      { from: '菠菠', text: '领导太蠢了，私聊' },
    ],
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
    text: '入住新家！楼下就是达美茵披萨，夜宵不愁了嘿嘿嘿',
    media: 'pizzaStore',
    time: '6天前',
    likes: ['兔兔', '菠菠'],
    comments: [{ from: '兔兔', text: '想吃可可火山馅的了' }],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '搬家第一阶段战报：断舍离失败，行李袋越理越多',
    media: 'moveImg',
    time: '3天前',
    location: '杭州',
    likes: ['菠菠'],
  },
  {
    id: 'dandan',
    name: '丹丹',
    text: '三年了，三年又三年，职业生涯第一款芯片终于要流片了',
    time: '5天前',
    location: '上海',
    likes: ['雷克萨', '菠菠'],
    comments: [
      { from: '雷克萨', text: '啊啊啊啊丹丹你是一个给电子设备注入灵魂的低功耗魔法师小蛋糕！✨——智驾PN8165芯片一次流片成功那刻，我直接对着示波器尖叫！' },
      { from: '莉娜', text: '啊啊啊啊丹丹你是一个给电子设备注入灵魂的低功耗魔法师小蛋糕！✨——智驾PN8165芯片一次流片成功那刻，我直接对着示波器尖叫！' },
      { from: '丹丹', text: '？' },
      { from: '菠菠', text: '不要在这理发店' }
    ],
  },
  {
    id: 'lina',
    name: '莉娜',
    text: '人生第一份工作！',
    media: 'linaBadge',
    time: '2年前',
    likes: ['雷克萨', '兔兔', '奶龙', '丹丹', '菠菠'],
    comments: [{ from: '菠菠', text: '恭喜阁下可以称帝了！' }],
  },
]
