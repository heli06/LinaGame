import { ChevronLeft } from 'lucide-react'
import { useUiStore } from '../../stores/uiStore'
import { ARTICLES } from '../../story/data/articles'
import { getMedia } from '../../assets/media'
import { dispatch } from '../../story/engine'

/** 公众号文章 H5 排版页 */
export default function ArticleView() {
  const ui = useUiStore
  const id = useUiStore((s) => s.wechatArticle)
  const article = ARTICLES.find((a) => a.id === id)
  if (!article) return null
  const Photo = article.photo ? getMedia(article.photo) : null

  return (
    <div className="flex h-full flex-col bg-white">
      <header className="flex h-12 shrink-0 items-center px-2">
        <button
          onClick={() =>
            ui.getState().set({ wechatView: article.id === 'irrational' ? 'chat' : 'official' })
          }
          className="p-1 text-ink-1"
        >
          <ChevronLeft size={26} />
        </button>
        <span className="flex-1 text-center text-[13px] text-ink-2">音浪科技生活号</span>
        <span className="w-8" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-10">
        <h1 className="pt-4 text-[20px] font-bold leading-7 text-ink-1">{article.title}</h1>
        <p className="mt-2.5 border-b border-black/5 pb-3 text-[12px] text-ink-3">{article.meta}</p>

        {Photo && (
          <button
            onClick={() => {
              ui.getState().set({ wechatView: 'media', wechatMedia: article.photo!, wechatMediaBack: 'article' })
              dispatch({ type: 'mediaView', payload: { media: article.photo } })
            }}
            className="mt-4 block w-full overflow-hidden rounded-lg border border-black/10 transition active:scale-[0.98]"
          >
            <Photo width={330} height={180} />
            <span className="block bg-[#F7F7F7] px-3 py-2 text-[11px] text-ink-3">
              {article.photoCaption ?? '点击图片放大查看'}
            </span>
          </button>
        )}

        <div className="mt-4 space-y-4">
          {article.paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-7 text-[#333]">
              {p}
            </p>
          ))}
        </div>

        {article.quote && (
          <blockquote className="mt-5 border-l-[3px] border-[#7C3AED] bg-[#7C3AED]/5 px-4 py-3 text-[14px] italic leading-6 text-[#555]">
            {article.quote}
          </blockquote>
        )}

        <p className="mt-8 text-center text-[11px] text-ink-3">阅读 10w+ · 点赞 328 · 本文章纯属虚构</p>
      </div>
    </div>
  )
}
