import Link from 'next/link'

export default function PostCard({ post }) {
  return (
    <li className="border-b border-ink-200 py-6 first:pt-0 last:border-b-0">
      <Link href={`/posts/${post.id}`} className="group flex flex-col sm:flex-row gap-4 sm:gap-6 justify-between items-stretch">
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-lg font-semibold text-ink-900 group-hover:text-moss-600 transition-colors">
              {post.title}
            </h2>
            <p className="mt-1.5 text-sm text-ink-600 line-clamp-2">{post.excerpt}</p>
          </div>
          <p className="mt-4 text-xs text-ink-400">{post.author}</p>
        </div>
        {post.image && (
          <div className="w-full sm:w-32 h-44 sm:h-24 shrink-0 overflow-hidden rounded-md border border-ink-200 shadow-sm">
            <img
              src={post.image}
              alt=""
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        )}
      </Link>
    </li>
  )
}
