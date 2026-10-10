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
    name: '孤独的根号十三',
    text: '新家的走廊有一种梦核感，每天下班都像穿越回2005年',
    media: 'corridor',
    time: '13小时前',
    location: '杭州',
    likes: ['兔兔', '面面俱到'],
    comments: [{ from: '兔兔', text: '这不是我家老楼道吗哈哈哈' }],
  },
  {
    id: 'tutu',
    name: '兔兔',
    text: '本周末跑团！@DM 快带我们开新本！克苏鲁还是跑团经典，麦熊总缺席可还行？',
    time: '1天前',
    likes: ['许温泽', '阿伟不加班', '孤独的根号十三'],
  },
  {
    id: 'awei',
    name: '阿伟不加班',
    text: '周末绝不加班，flag已立，桌游馆集合。',
    time: '2天前',
  },
  {
    id: 'lina',
    name: '孤独的根号十三',
    text: '搬家第一阶段战报：断舍离失败，纸箱越理越多',
    media: 'boxes',
    time: '3天前',
    location: '永安社区',
    likes: ['老K'],
  },
  {
    id: 'lina',
    name: '孤独的根号十三',
    text: '楼下就是达美茵披萨（网商路店），深夜的快乐老家',
    media: 'pizza',
    time: '6天前',
    likes: ['兔兔', '阿伟不加班'],
    comments: [{ from: '兔兔', text: '下次去蹭饭' }],
  },
  {
    id: 'lina',
    name: '孤独的根号十三',
    text: '入职两周年，公司门口的大玩偶还是那么显眼',
    media: 'gate',
    time: '1个月前',
    likes: ['面面俱到', '老K', '许温泽'],
  },
  {
    id: 'lina',
    name: '孤独的根号十三',
    text: '人生第一份工作！第一天打卡！工牌照片必须发出来纪念',
    media: 'badgeRight',
    time: '2年前',
    likes: ['许温泽', '兔兔', '阿伟不加班', '面面俱到', '老K'],
    comments: [{ from: '阿伟不加班', text: '恭喜恭喜！' }],
  },
]
