import { F } from '../flags'
import type { Trigger } from '../types'
import { useProfileStore } from '../../stores/profileStore'

const vipNow = () => useProfileStore.getState().vip

/** 音浪APP下载安装 */
const downloadYinlang: Trigger = {
  id: 'act5-download',
  on: 'downloadYinlang',
  effects: [{ kind: 'flags', set: [F.yinlangInstalled] }],
}

/** 提交投诉/反馈：普通用户 */
const complaintNormal: Trigger = {
  id: 'act5-complaintNormal',
  on: 'complaintSubmit',
  when: () => vipNow() === 'none',
  effects: [
    { kind: 'flags', set: [F.complaintSent] },
    {
      kind: 'feedback',
      text: '工单已提交（编号 #20347）。普通用户等待时间较长（预计72小时），升级账户可以进入加速通道哦~',
    },
  ],
}

/** 提交投诉/反馈：VIP 用户 */
const complaintVip: Trigger = {
  id: 'act5-complaintVip',
  on: 'complaintSubmit',
  when: () => vipNow() === 'vip',
  effects: [
    { kind: 'flags', set: [F.complaintSent] },
    {
      kind: 'feedback',
      text: '检测到您已是VIP会员，已为您加急（预计2小时）。升级SVIP，获得专属客服支持，秒级回复！',
    },
  ],
}

/** 提交投诉/反馈：SVIP 用户 → 专属客服接入 */
const complaintSvip: Trigger = {
  id: 'act5-complaintSvip',
  on: 'complaintSubmit',
  when: () => vipNow() === 'svip',
  effects: [
    { kind: 'flags', set: [F.complaintSent, F.serviceConnected] },
    {
      kind: 'feedback',
      text: '专属客服已接入……您好，请问有什么可以帮您？为方便我们的技术人员稍后与您联系，请留下您的手机号和微鸟号，请保持通讯畅通。',
    },
  ],
}

/** 兑换 VIP：标记 flag，若此前已投诉则推送"升级SVIP"客服回复 */
const redeemVip: Trigger = {
  id: 'act5-redeemVip',
  on: 'vipRedeem',
  match: (p) => p.level === 'vip',
  effects: [
    { kind: 'flags', set: [F.vipGot] },
    {
      kind: 'feedback',
      when: F.complaintSent,
      text: '检测到您已是VIP会员，已为您加急。升级SVIP，获得专属客服支持，秒级回复！',
    },
  ],
}

/** 兑换 SVIP：专属客服接入（投诉未处理时推送客服消息） */
const redeemSvip: Trigger = {
  id: 'act5-redeemSvip',
  on: 'vipRedeem',
  match: (p) => p.level === 'svip',
  effects: [
    { kind: 'flags', set: [F.svipGot, F.serviceConnected] },
    {
      kind: 'feedback',
      when: F.complaintSent,
      text: '专属客服已接入……您好，请问有什么可以帮您？为方便我们的技术人员稍后与您联系，请留下您的手机号和微鸟号，请保持通讯畅通。',
    },
  ],
}

/** 客服收到玩家联系方式 → "技术人员"（莉娜）上线 */
const contactSubmit: Trigger = {
  id: 'act5-contactSubmit',
  on: 'contactSubmit',
  effects: [
    { kind: 'flags', set: [F.contactGiven] },
    {
      kind: 'feedback',
      text: '已收到您的联系方式。我们的技术人员稍后会和您联系，请保持通讯畅通。',
    },
    {
      kind: 'push',
      msgs: [
        {
          conv: 'lina',
          from: 'lina',
          type: 'text',
          text: '您好尊敬的用户，这里是音浪科技专属客服，工号1037258为您服务，您反馈的问题我们已收到……',
          delay: 50,
        },
        { conv: 'lina', from: 'lina', type: 'text', text: '等等。', delay: 6 },
        { conv: 'lina', from: 'lina', type: 'text', text: '卧槽怎么是你？？？', delay: 4 },
        { conv: 'lina', from: 'lina', type: 'text', text: '许温泽？！！你投诉我？？？！', delay: 4 },
      ],
    },
    { kind: 'flags', set: [F.linaReturned] },
  ],
}

export const act5Triggers: Trigger[] = [
  downloadYinlang,
  complaintNormal,
  complaintVip,
  complaintSvip,
  redeemVip,
  redeemSvip,
  contactSubmit,
]
