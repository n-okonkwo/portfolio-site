import { isTodo, Todo } from './Todo.jsx'

// A 16:9 video: YouTube/Vimeo embed URL, or a video file (.mp4/.webm) in /public.
// Shows a TODO placeholder while the URL is missing.
export default function Media({ url, title }) {
  if (isTodo(url)) {
    return (
      <div className="grid aspect-video place-items-center rounded-xl border border-dashed border-line bg-surface p-6 text-center">
        <div className="grid justify-items-center gap-3">
          <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full border border-line text-muted">
            ▶
          </span>
          <Todo label={url.todo} />
        </div>
      </div>
    )
  }
  if (/\.(mp4|webm)$/i.test(url)) {
    return (
      <video controls preload="metadata" className="aspect-video w-full rounded-xl border border-line bg-surface" aria-label={title}>
        <source src={url} />
      </video>
    )
  }
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-line bg-surface">
      <iframe
        src={url}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  )
}
