import { useState } from 'react'
import { ChevronLeft, X, ShieldCheck, BadgeCheck, KeyRound } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { useStoryStore } from '../../stores/storyStore'
import { usePhoneStore } from '../../stores/phoneStore'
import { ARTICLES } from '../../story/data/articles'
import { checkBadge, checkPassword } from '../../story/answers'
import { dispatch } from '../../story/engine'
import { F } from '../../story/flags'
import { getMedia } from '../../assets/media'

/** 公众号 H5：文章列表 + 访问申请（员工通道登录谜题） */
export default function OfficialAccount() {
  const ui = useUiStore
  const showToast = usePhoneStore((s) => s.showToast)
  const flags = useStoryStore((s) => s.flags)
  const [sheet, setSheet] = useState<'none' | 'main' | 'visitor' | 'employee'>('none')
  const [badge, setBadge] = useState('')
  const [pwd, setPwd] = useState('')
  const [err, setErr] = useState('')
  const [code, setCode] = useState('')
  const loggedIn = flags.includes(F.loggedIn)

  const doEmployeeLogin = () => {
    if (!checkBadge(badge) || !checkPassword(pwd)) {
      setErr('工号或密码不正确，请检查')
      return
    }
    setErr('')
    dispatch({ type: 'loginOfficial', payload: { badge, pwd } })
    showToast('登录成功：员工通道已验证')
    setSheet('none')
  }

  const articles = ARTICLES.filter((a) => a.id !== 'irrational')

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

      {/* 右下角悬浮"访问申请" */}
      <button
        onClick={() => setSheet('main')}
        className="absolute bottom-20 right-4 flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-4 py-2.5 text-[13px] font-medium text-white shadow-lg shadow-[#7C3AED]/40 transition active:scale-95"
      >
        <ShieldCheck size={15} />
        访问申请
      </button>

      {/* 申请面板 */}
      {sheet !== 'none' && (
        <div className="absolute inset-0 z-30 flex items-end bg-black/40" onClick={() => setSheet('none')}>
          <div
            className="max-h-[70%] w-full overflow-y-auto rounded-t-2xl bg-white p-5 no-scrollbar"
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
                {loggedIn && (
                  <div className="mb-2 rounded-lg bg-wechat-green/10 px-4 py-3 text-[13px] text-wechat-green">
                    已登录员工通道（工号验证通过），可为访客生成当日凭证。
                  </div>
                )}
                <button
                  onClick={() => setSheet('visitor')}
                  className="flex w-full items-center gap-3 rounded-xl border border-black/10 px-4 py-3.5 text-left active:bg-black/5"
                >
                  <BadgeCheck size={22} className="text-sky" />
                  <span className="flex-1">
                    <span className="block text-[15px] font-medium text-ink-1">访客通道</span>
                    <span className="block text-[11px] text-ink-3">凭开放日访客短信申请入园</span>
                  </span>
                </button>
                <button
                  onClick={() => setSheet('employee')}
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

            {sheet === 'visitor' && (
              <div>
                <p className="mb-2 text-[13px] leading-5 text-ink-2">
                  请输入公众开放日当天的访客短信验证码：
                </p>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="短信验证码"
                  className="mb-3 h-11 w-full rounded-lg border border-black/15 px-3 text-[15px] text-ink-1"
                />
                <button
                  onClick={() => {
                    if (code.trim()) {
                      showToast('验证失败：开放日凭证仅当日有效')
                      setCode('')
                    } else {
                      showToast('请输入验证码')
                    }
                  }}
                  className="w-full rounded-lg bg-[#7C3AED] py-3 text-[15px] font-medium text-white active:scale-[0.98]"
                >
                  提交申请
                </button>
                <p className="mt-3 text-center text-[11px] text-ink-3">开放日已结束，历史凭证不可复用</p>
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
          </div>
        </div>
      )}
    </div>
  )
}
