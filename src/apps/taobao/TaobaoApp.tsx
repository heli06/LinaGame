import { useState } from 'react'
import { ChevronLeft, MapPin, Plus, Search, ShoppingCart, Timer } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useProfileStore } from '../../stores/profileStore'
import { useStoryStore } from '../../stores/storyStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { dispatch } from '../../story/engine'
import { OLD_ADDRESS, LINA_COMMUNITY, LINA_ROOM, normalize } from '../../story/answers'
import { CHAR } from '../../story/characters'
import { F } from '../../story/flags'
import type { Order } from '../../stores/profileStore'

/** 省 → 市 可选列表（含剧情需要的 浙江省/杭州市） */
const REGIONS: Record<string, string[]> = {
  北京市: ['北京市'],
  上海市: ['上海市'],
  江苏省: ['南京市', '苏州市', '无锡市'],
  浙江省: ['杭州市', '宁波市', '温州市'],
  广东省: ['广州市', '深圳市', '东莞市'],
}

/** 收货地址簿里虚构的群友 / 自己的地址（点非莉娜的会提示「先找莉娜要紧」） */
const FAKE_ADDRS: { name: string; region: string; detail: string }[] = [
  { name: '许温泽', region: '北京市 朝阳区', detail: '望京西园4号楼1802' },
  { name: '菠菠', region: '上海市 浦东新区', detail: '花木路仁恒公寓12栋' },
  { name: '奶龙', region: '江苏省 南京市', detail: '鼓楼区西康路小区8栋3单元' },
  { name: '丹丹', region: '上海市 徐汇区', detail: '漕溪北路玉兰花苑5栋' },
  { name: '兔兔', region: '浙江省 杭州市', detail: '西湖区文三路华星时代广场' },
]

/** 商品目录：点进商品详情页展示对应商品（不再写死芋泥啵啵鲜奶茶） */
const PRODUCTS = [
  {
    id: 'boba',
    name: '芋泥啵啵鲜奶茶',
    price: '9.9',
    tag: '新品尝鲜',
    emoji: '🧋',
    desc: '绵密芋泥×Q弹啵啵×鲜奶顶流组合。深夜加班、跑团补给、失联抢救必备饮品。',
  },
  {
    id: 'grape',
    name: '多肉葡萄冻冻',
    price: '12.9',
    tag: '第2杯半价',
    emoji: '🍇',
    desc: '整颗去皮葡萄×Q弹冻冻×清爽绿茶底，一口爆汁，甜而不腻。',
  },
  {
    id: 'chicken',
    name: '深夜炸鸡全家桶',
    price: '29.9',
    tag: '买一送一',
    emoji: '🍗',
    desc: '金黄脆皮×多汁嫩肉，深夜放毒专用，配桌游一桶刚好。',
  },
  {
    id: 'pizza',
    name: '达美茵披萨小份',
    price: '19.9',
    tag: '热销',
    emoji: '🍕',
    desc: '薄脆饼底×双倍芝士×丰富配料，拉丝到停不下来。',
  },
]

/** 淘了个宝闪购：奶茶下单 → 骑手上门探望 */
export default function TaobaoApp() {
  const view = useUiStore((s) => s.taobaoView)
  switch (view) {
    case 'product':
      return <ProductView />
    case 'address':
      return <AddressBook />
    case 'newAddress':
      return <NewAddress />
    case 'order':
      return <OrderView />
    default:
      return <Home />
  }
}

function Head({ title, back }: { title: string; back?: () => void }) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-1 bg-[#F4511E] bg-gradient-to-b from-[#FF7043] to-[#F4511E] px-2 text-white">
      {back && (
        <button onClick={back} className="p-1">
          <ChevronLeft size={24} />
        </button>
      )}
      <h1 className="flex-1 text-center text-[16px] font-semibold">{title}</h1>
      <ShoppingCart size={19} />
    </header>
  )
}

function Home() {
  const ui = useUiStore
  const orders = useProfileStore((s) => s.orders)
  return (
    <div className="flex h-full flex-col bg-[#F5F5F5]">
      <header className="flex h-14 shrink-0 items-center gap-2 bg-[#F4511E] bg-gradient-to-b from-[#FF7043] to-[#F4511E] px-4 text-white">
        <span className="text-[17px] font-bold italic">淘了个宝</span>
        <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">闪购</span>
        <div className="ml-auto flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] text-ink-1">
          <Search size={12} className="text-ink-3" />
          芋泥啵啵鲜奶茶
        </div>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar p-3">
        <div className="mb-3 overflow-hidden rounded-xl bg-[#FF7043] bg-gradient-to-r from-[#FFB300] to-[#FF7043] p-4 text-white">
          <p className="text-[15px] font-bold">闪购到家 · 最快30分钟</p>
          <p className="mt-1 text-[11px] opacity-85">深夜奶茶续命专列，骑手为您探路</p>
        </div>
        {orders.length > 0 && (
          <button
            onClick={() => ui.getState().set({ taobaoView: 'order', taobaoOrderId: orders[0].id })}
            className="mb-3 flex w-full items-center gap-2 rounded-xl bg-white p-3 text-left shadow-sm active:scale-[0.98]"
          >
            <Timer size={18} className="text-[#FF7043]" />
            <span className="flex-1 text-[13px] text-ink-1">
              {orders[0].status === 'done' ? '最近订单已送达' : '骑手正在配送：' + orders[0].addr.slice(0, 12) + '…'}
            </span>
            <span className="text-[11px] text-ink-3">查看</span>
          </button>
        )}
        <div className="grid grid-cols-2 gap-3">
          {PRODUCTS.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              tag={p.tag}
              emoji={p.emoji}
              onClick={() => ui.getState().set({ taobaoView: 'product', taobaoProduct: p.id })}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductCard({ name, price, tag, emoji, onClick }: any) {
  return (
    <button onClick={onClick} className="overflow-hidden rounded-xl bg-white text-left shadow-sm transition active:scale-[0.97]">
      <div className="flex h-28 items-center justify-center bg-[#FFF3E0] bg-gradient-to-br from-[#FFF3E0] to-[#FFE0B2] text-5xl">
        {emoji}
      </div>
      <div className="p-2.5">
        <p className="text-[13px] font-medium text-ink-1">{name}</p>
        <p className="mt-1.5 flex items-center justify-between">
          <span className="text-[15px] font-bold text-[#F4511E]">¥{price}</span>
          <span className="rounded bg-[#FFF3E0] px-1 py-0.5 text-[10px] text-[#F4511E]">{tag}</span>
        </p>
      </div>
    </button>
  )
}

function ProductView() {
  const ui = useUiStore
  const productId = useUiStore((s) => s.taobaoProduct)
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0]
  const [count, setCount] = useState(1)
  return (
    <div className="flex h-full flex-col bg-white">
      <Head title="商品详情" back={() => ui.getState().set({ taobaoView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="flex h-52 items-center justify-center bg-[#FFF3E0] bg-gradient-to-br from-[#FFF3E0] to-[#FFCC80] text-[110px]">{product.emoji}</div>
        <div className="p-4">
          <p className="flex items-baseline gap-2">
            <span className="text-[22px] font-bold text-[#F4511E]">¥{product.price}</span>
            <span className="text-[11px] text-ink-3">已售10w+ · 好评率99%</span>
          </p>
          <p className="mt-1 text-[16px] font-medium text-ink-1">{product.name}（大杯·标准糖·去冰）</p>
          <p className="mt-2 text-[12px] leading-5 text-ink-2">{product.desc}</p>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-[#F7F7F7] px-4 py-3">
            <span className="text-[14px] text-ink-1">购买数量</span>
            <span className="flex items-center gap-3">
              <button onClick={() => setCount(Math.max(1, count - 1))} className="h-7 w-7 rounded-full bg-white text-[16px] text-ink-1 shadow active:scale-90">-</button>
              <span className="w-6 text-center text-[15px] font-semibold text-ink-1">{count}</span>
              <button onClick={() => setCount(count + 1)} className="h-7 w-7 rounded-full bg-white text-[16px] text-ink-1 shadow active:scale-90">+</button>
            </span>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3 border-t border-black/5 px-4 py-3">
        <span className="text-[12px] text-ink-3">合计 ¥{(Number(product.price) * count).toFixed(1)}</span>
        <button
          onClick={() => ui.getState().set({ taobaoView: 'address' })}
          className="flex-1 rounded-full bg-[#F4511E] bg-gradient-to-r from-[#FF7043] to-[#F4511E] py-3 text-[15px] font-semibold text-white shadow-md shadow-orange-300 active:scale-[0.98]"
        >
          选择地址下单
        </button>
      </div>
    </div>
  )
}

function AddressBook() {
  const ui = useUiStore
  const custom = useUiStore((s) => s.taobaoCustomAddr)
  const showToast = usePhoneStore((s) => s.showToast)
  return (
    <div className="flex h-full flex-col bg-[#F5F5F5]">
      <Head title="收货地址" back={() => ui.getState().set({ taobaoView: 'product' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-3">
        <p className="mb-2 px-1 text-[11px] text-ink-3">常用地址</p>
        <AddressRow
          title="莉娜"
          detail={OLD_ADDRESS}
          onClick={() => confirmOrder(OLD_ADDRESS, 'old')}
        />
        {FAKE_ADDRS.map((a) => (
          <AddressRow
            key={a.name}
            title={a.name}
            detail={`${a.region} ${a.detail}`}
            onClick={() =>
              a.name === '许温泽'
                ? confirmOrder(`${a.region} ${a.detail}`, 'self')
                : showToast('先找莉娜要紧')
            }
          />
        ))}
        {custom && (
          <AddressRow title="莉娜" detail={custom} note="新地址" onClick={() => confirmOrder(custom, 'correct')} />
        )}
        <button
          onClick={() => ui.getState().set({ taobaoView: 'newAddress' })}
          className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-3 text-[14px] text-[#FF7043] shadow-sm active:scale-[0.98]"
        >
          <Plus size={16} /> 新建收货地址
        </button>
      </div>
    </div>
  )
}

function AddressRow({ title, detail, note, onClick }: any) {
  return (
    <button onClick={onClick} className="mb-2 block w-full rounded-xl bg-white p-4 text-left shadow-sm transition active:scale-[0.98]">
      <p className="flex items-center gap-2 text-[15px] font-medium text-ink-1">
        {title}
        {note && (<span className="rounded bg-[#FFF3E0] px-1.5 py-0.5 text-[10px] text-[#F4511E]">{note}</span>)}
      </p>
      <p className="mt-1 flex items-center gap-1 text-[13px] leading-5 text-ink-2">
        <MapPin size={13} className="shrink-0 text-[#FF7043]" />
        {detail}
      </p>
    </button>
  )
}

function NewAddress() {
  const ui = useUiStore
  const showToast = usePhoneStore((s) => s.showToast)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [province, setProvince] = useState('')
  const [city, setCity] = useState('')
  const [detail, setDetail] = useState('')

  const cities = province ? REGIONS[province] ?? [] : []

  const save = () => {
    if (!name.trim() || !phone.trim() || !province || !city || !detail.trim()) {
      showToast('请填写完整的收货信息')
      return
    }
    const okName = name.trim().length > 0
    const okPhone = phone.trim() === CHAR.lina.phone || phone.trim() === CHAR.me.phone
    const okRegion = province === '浙江省' && city === '杭州市'
    const okDetail = normalize(detail).includes(LINA_COMMUNITY) && normalize(detail).includes(LINA_ROOM)
    const addr = `${province}${city}${detail.trim()}`
    if (!(okName && okPhone && okRegion && okDetail)) {
      showToast('订单已提交，请等待骑手反馈')
      confirmOrder(addr, 'unknown')
      return
    }
    ui.getState().set({ taobaoCustomAddr: addr })
    showToast('新地址已保存')
    confirmOrder(addr, 'correct')
  }

  return (
    <div className="flex h-full flex-col bg-[#F5F5F5]">
      <Head title="新建收货地址" back={() => ui.getState().set({ taobaoView: 'address' })} />
      <div className="flex-1 p-4">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="收货人姓名"
            className="mb-3 h-11 w-full border-b border-black/10 pb-2 text-[15px] text-ink-1 placeholder:text-ink-3"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="手机号码"
            inputMode="numeric"
            className="mb-3 h-11 w-full border-b border-black/10 pb-2 text-[15px] text-ink-1 placeholder:text-ink-3"
          />
          <div className="mb-3 flex gap-2">
            <select
              value={province}
              onChange={(e) => {
                setProvince(e.target.value)
                setCity('')
              }}
              className="h-11 flex-1 border-b border-black/10 bg-white text-[15px] text-ink-1"
            >
              <option value="">省份</option>
              {Object.keys(REGIONS).map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 flex-1 border-b border-black/10 bg-white text-[15px] text-ink-1"
            >
              <option value="">城市</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <input
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="详细地址与门牌号，如：望春社区501"
            className="mb-1 h-11 w-full border-b border-black/10 pb-2 text-[15px] text-ink-1 placeholder:text-ink-3"
          />
        </div>
        <button
          onClick={save}
          className="mt-4 w-full rounded-full bg-[#F4511E] bg-gradient-to-r from-[#FF7043] to-[#F4511E] py-3 text-[15px] font-semibold text-white shadow-md active:scale-[0.98]"
        >
          保存并下单
        </button>
      </div>
    </div>
  )
}

function confirmOrder(addr: string, tag: string) {
  const ui = useUiStore
  const productId = ui.getState().taobaoProduct
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0]
  // 给自己（许温泽）下单：触发外卖彩蛋结局
  if (tag === 'self') {
    useStoryStore.getState().addFlags([F.eggTakeout])
    return
  }
  // 下单前先判断：旧地址是否已下过单（避免被 once 触发器吞掉反馈）
  const alreadyOld = tag === 'old' && useStoryStore.getState().flags.includes(F.orderOldPlaced)
  const order = useProfileStore
    .getState()
    .placeOrder(addr, tag, { name: product.name, price: product.price, emoji: product.emoji })
  dispatch({ type: 'placeOrder', payload: { addr, tag, orderId: order.id } })
  // 地址不对：订单照常生成，但每次下错都会收到"地址好像不太对"的短信反馈，且不推进剧情。
  // 触发器是 once 机制，首次后会失效，故在此直接调度短信以保证可重复反馈（不在保存当下即时提示）。
  if (tag === 'unknown') {
    useStoryStore.getState().scheduleSms(
      'rider',
      '【淘了个宝】您好，您填写的地址或电话号码好像不太对，请核对后重新下单',
      6,
      undefined,
      order.id,
    )
  }
  // 旧地址重复下单：once 触发器已失效、不会再推进剧情，这里补发一条骑手短信给反馈
  if (alreadyOld) {
    useStoryStore.getState().scheduleSms(
      'rider',
      '【淘了个宝】您好，您的奶茶订单已送达望春小区3栋2单元501。骑手反馈：房门开着，屋里是空的。奶茶放在门把手上了，请联系收货人确认~',
      6,
      undefined,
      order.id,
    )
  }
  ui.getState().set({ taobaoView: 'order', taobaoOrderId: order.id })
}

function OrderView() {
  const ui = useUiStore
  const orderId = useUiStore((s) => s.taobaoOrderId)
  const orders = useProfileStore((s) => s.orders)
  const order: Order | undefined = orders.find((o) => o.id === orderId) ?? orders[0]

  const done = order?.status === 'done'
  const product = order?.product ?? { name: '芋泥啵啵鲜奶茶', price: '9.9', emoji: '🧋' }

  return (
    <div className="flex h-full flex-col bg-[#F5F5F5]">
      <Head title="订单详情" back={() => ui.getState().set({ taobaoView: 'home' })} />
      <div className="flex-1 overflow-y-auto no-scrollbar p-4">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <p className={`text-[16px] font-semibold ${done ? 'text-wechat-green' : 'text-[#FF7043]'}`}>
            {done ? '订单已完成' : '🛵 骑手接单中，马上出发'}
          </p>
          <p className="mt-2 flex items-center gap-1 text-[13px] leading-5 text-ink-2">
            <MapPin size={13} className="shrink-0 text-[#FF7043]" />
            {order?.addr}
          </p>
          <div className="mt-3 flex items-center gap-3 border-t border-black/5 pt-3">
            <span className="text-4xl">{product.emoji}</span>
            <span className="flex-1 text-[13px] text-ink-1">
              {product.name} ×1
              <span className="block text-[11px] text-ink-3">大杯·标准糖·去冰</span>
            </span>
            <span className="text-[14px] font-bold text-[#F4511E]">¥{product.price}</span>
          </div>
          <p className="mt-3 border-t border-black/5 pt-3 text-[12px] leading-5 text-ink-2">
            备注：（给骑手：帮忙看看收货地址家里有没有人）
          </p>
        </div>
        <p className="mt-4 px-2 text-[12px] leading-5 text-ink-3">
          {done
            ? '骑手已回传配送结果，请留意短信。'
            : '配送结果将以短信形式发送至你的手机，请保持通讯畅通。'}
        </p>
      </div>
    </div>
  )
}
