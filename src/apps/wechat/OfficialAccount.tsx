import { useState } from 'react'
import { ChevronLeft, X, BadgeCheck, KeyRound, Plus, Trash2 } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useStoryStore } from '../../stores/storyStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { ARTICLES } from '../../story/data/articles'
import { checkBadge, checkPassword, TUTU_PHONE } from '../../story/answers'
import { dispatch } from '../../story/engine'
import { F } from '../../story/flags'
import { getMedia } from '../../assets/media'

/** 访客信息（姓名/理由仅必填，手机号必须是兔兔的） */
interface Visitor {
  name: string
  phone: string
  reason: string
}

const emptyVisitor = (): Visitor => ({ name: '', phone: '', reason: '' })

/** 生活号 H5：文章列表 + 底部菜单（最右"访问申请"）+ 员工通道登录与访客表单 */
export default function OfficialAccount() {
  const ui = useUiStore
  const showToast = usePhoneStore((s) => s.showToast)
  const flags = useStoryStore((s) => s.flags)
  const [sheet, setSheet] = useState<'none' | 'main' | 'employee' | 'form'>('none')
  const [badge, setBadge] = useState('')
  const [pwd, setPwd] = useState('')
  const [err, setErr] = useState('')
  const [visitors, setVisitors] = useState<Visitor[]>([emptyVisitor()])
  const [formErr, setFormErr] = useState('')
  const loggedIn = flags.includes(F.loggedIn)
  const visitorSent = flags.includes(F.visitorSent)

  const doEmployeeLogin = () => {
    if (!checkBadge(badge) || !checkPassword(pwd)) {
      setErr('工号或密码不正确，请检查')
      return
    }
    setErr('')
    useStoryStore.getState().addFlags([F.loggedIn])
    showToast('登录成功：员工通道已验证')
    setSheet('form')
  }

  const updateVisitor = (i: number, patch: Partial<Visitor>) => {
    setVisitors((list) => list.map((v, k) => (k === i ? { ...v, ...patch } : v)))
  }

  const submitForm = () => {
    if (visitorSent) {
      showToast('当日凭证已生成，请勿重复提交')
      return
    }
    for (const [i, v] of visitors.entries()) {
      if (!v.name.trim() || !v.reason.trim()) {
        setFormErr(`第 ${i + 1} 位访客的姓名和来访理由为必填项`)
        return
      }
      if (!/^\d{10}$/.test(v.phone.trim())) {
        setFormErr(`第 ${i + 1} 位访客的手机号码需为 10 位`)
        return
      }
    }
    setFormErr('')
    // 只校验 10 位；填的是兔兔本人则兔兔能收到短信并进场，否则提交成功但兔兔收不到，会来催促
    const ok = visitors.every((v) => v.phone.trim() === TUTU_PHONE)
    dispatch({ type: ok ? 'visitorApply' : 'visitorWrong', payload: { visitors } })
    showToast('访客申请已提交')
    setSheet('none')
  }

  const articles = ARTICLES.filter((a) => a.id !== 'irrational')
  const menu = ['音浪动态', '听点好歌', '联系我们'] as const

  return (
    <div className="relative flex h-full flex-col bg-[#F2F2F7]">
      <header className="flex h-12 shrink-0 items-center gap-2 bg-white px-2 shadow-sm">
        <button onClick={() => ui.getState().set({ wechatView: 'list' })} className="p-1 text-ink-1">
          <ChevronLeft size={26} />
        </button>
        <h1 className="flex-1 text-center text-[15px] font-semibold text-ink-1">音浪科技生活号</h1>
        <span className="w-8" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="flex items-center gap-3 bg-white px-4 py-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED] text-lg font-bold text-white">
            音
          </span>
          <div>
            <p className="text-[15px] font-semibold text-ink-1">音浪科技生活号</p>
            <p className="text-[11px] text-ink-3">服务号 · 认证企业 · 杭州</p>
          </div>
        </div>
        <div className="mt-2 space-y-2 px-3 py-3">
          {articles.map((a) => {
            const Photo = a.photo ? getMedia(a.photo) : null
            return (
              <button
                key={a.id}
                onClick={() => {
                  ui.getState().set({ wechatView: 'article', wechatArticle: a.id })
                  dispatch({ type: 'articleRead', payload: { id: a.id } })
                }}
                className="flex w-full items-start gap-3 rounded-lg bg-white p-3 text-left shadow-sm transition active:scale-[0.98]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold leading-5 text-ink-1">{a.title}</p>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-4 text-ink-3">{a.digest}</p>
                </div>
                {Photo && (
                  <span className="shrink-0 overflow-hidden rounded-md border border-black/10">
                    <Photo width={72} height={54} />
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <p className="px-6 py-8 text-center text-[11px] leading-5 text-ink-3">
          YINLANG TECH · 让每一次发声都有回响
        </p>
      </div>

      {/* 底部菜单栏（公众号样式） */}
      <nav className="flex shrink-0 items-stretch border-t border-black/10 bg-[#F7F7F7]">
        {menu.map((m) => (
          <button
            key={m}
            onClick={() => showToast('功能开发中，敬请期待')}
            className="flex flex-1 items-center justify-center gap-1 py-3 text-[13px] text-ink-1 active:bg-black/5"
          >
            {m}
            <span className="text-[10px] text-ink-3">≡</span>
          </button>
        ))}
        <button
          onClick={() => setSheet('main')}
          className="flex flex-1 items-center justify-center gap-1 border-l border-black/10 py-3 text-[13px] font-medium text-ink-1 active:bg-black/5"
        >
          访问申请
          <span className="text-[10px] text-ink-3">≡</span>
        </button>
      </nav>

      {/* 申请面板 */}
      {sheet !== 'none' && (
        <div className="absolute inset-0 z-30 flex items-end bg-black/40" onClick={() => setSheet('none')}>
          <div
            className="max-h-[75%] w-full overflow-y-auto rounded-t-2xl bg-white p-5 no-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[16px] font-semibold text-ink-1">音浪园区 · 访问申请</p>
              <button onClick={() => setSheet('none')} className="p-1 text-ink-3">
                <X size={18} />
              </button>
            </div>

            {sheet === 'main' && (
              <div className="space-y-3">
                {visitorSent && (
                  <div className="mb-2 rounded-lg bg-wechat-green/10 px-4 py-3 text-[13px] text-wechat-green">
                    已为访客生成当日入园凭证。
                  </div>
                )}
                {loggedIn && !visitorSent && (
                  <div className="mb-2 rounded-lg bg-wechat-green/10 px-4 py-3 text-[13px] text-wechat-green">
                    已登录员工通道（工号验证通过），可为访客生成当日凭证。
                  </div>
                )}
                <button
                  onClick={() => showToast('请凭访客短信入园哦')}
                  className="flex w-full items-center gap-3 rounded-xl border border-black/10 px-4 py-3.5 text-left active:bg-black/5"
                >
                  <BadgeCheck size={22} className="text-sky" />
                  <span className="flex-1">
                    <span className="block text-[15px] font-medium text-ink-1">访客通道</span>
                    <span className="block text-[11px] text-ink-3">凭开放日访客短信申请入园</span>
                  </span>
                </button>
                <button
                  onClick={() => (loggedIn ? setSheet('form') : setSheet('employee'))}
                  className="flex w-full items-center gap-3 rounded-xl border border-black/10 px-4 py-3.5 text-left active:bg-black/5"
                >
                  <KeyRound size={22} className="text-gold" />
                  <span className="flex-1">
                    <span className="block text-[15px] font-medium text-ink-1">员工通道</span>
                    <span className="block text-[11px] text-ink-3">员工工号登录，可为访客生成申请</span>
                  </span>
                </button>
              </div>
            )}

            {sheet === 'employee' && (
              <div>
                <p className="mb-2 text-[13px] leading-5 text-ink-2">请输入员工工号与登录密码：</p>
                <input
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="工号"
                  className="mb-3 h-11 w-full rounded-lg border border-black/15 px-3 text-[15px] text-ink-1"
                />
                <input
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && doEmployeeLogin()}
                  placeholder="密码"
                  className="mb-2 h-11 w-full rounded-lg border border-black/15 px-3 text-[15px] text-ink-1"
                />
                {err && <p className="mb-2 text-[12px] text-danger">{err}</p>}
                <button
                  onClick={doEmployeeLogin}
                  className="w-full rounded-lg bg-[#7C3AED] py-3 text-[15px] font-medium text-white active:scale-[0.98]"
                >
                  登录
                </button>
                <p className="mt-3 text-center text-[11px] leading-4 text-ink-3">
                  提示：密码规则可在公众号文章与群聊天记录中寻找
                </p>
              </div>
            )}

            {sheet === 'form' && (
              <div>
                <p className="mb-2 text-[13px] leading-5 text-ink-2">
                  请填写访客信息（最多 3 位）：
                </p>
                {visitors.map((v, i) => (
                  <div key={i} className="mb-3 rounded-xl border border-black/10 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-[13px] font-medium text-ink-1">访客 {i + 1}</p>
                      {visitors.length > 1 && (
                        <button
                          onClick={() => setVisitors((list) => list.filter((_, k) => k !== i))}
                          className="p-1 text-ink-3 active:text-danger"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                    <input
                      value={v.name}
                      onChange={(e) => updateVisitor(i, { name: e.target.value })}
                      placeholder="访客姓名（必填）"
                      className="mb-2 h-10 w-full rounded-lg border border-black/15 px-3 text-[14px] text-ink-1"
                    />
                    <input
                      value={v.phone}
                      onChange={(e) => updateVisitor(i, { phone: e.target.value })}
                      placeholder="手机号码（必填）"
                      inputMode="numeric"
                      className="mb-2 h-10 w-full rounded-lg border border-black/15 px-3 text-[14px] text-ink-1"
                    />
                    <input
                      value={v.reason}
                      onChange={(e) => updateVisitor(i, { reason: e.target.value })}
                      placeholder="来访理由（必填）"
                      className="h-10 w-full rounded-lg border border-black/15 px-3 text-[14px] text-ink-1"
                    />
                  </div>
                ))}
                {visitors.length < 3 && (
                  <button
                    onClick={() => setVisitors((list) => [...list, emptyVisitor()])}
                    className="mb-3 flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-black/20 py-2.5 text-[13px] text-ink-2 active:bg-black/5"
                  >
                    <Plus size={15} /> 添加访客
                  </button>
                )}
                {formErr && <p className="mb-2 text-[12px] text-danger">{formErr}</p>}
                <button
                  onClick={submitForm}
                  className="w-full rounded-lg bg-[#7C3AED] py-3 text-[15px] font-medium text-white active:scale-[0.98]"
                >
                  提交申请
                </button>
                <p className="mt-3 text-center text-[11px] leading-4 text-ink-3">
                  提交后凭证将以短信形式发送给访客
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
