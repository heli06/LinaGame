import type { Trigger } from './types'
import { act1Triggers } from './data/act1'
import { act2Triggers } from './data/act2'
import { act3Triggers } from './data/act3'
import { act4Triggers } from './data/act4'
import { act5Triggers } from './data/act5'
import { act6Triggers } from './data/act6'

/** 全部剧情触发器，按幕顺序注册（每个动作只命中第一个未触发的触发器） */
export const triggers: Trigger[] = [
  ...act1Triggers,
  ...act2Triggers,
  ...act3Triggers,
  ...act4Triggers,
  ...act5Triggers,
  ...act6Triggers,
]
