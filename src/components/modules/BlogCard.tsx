import { Link } from 'react-router-dom'
import type { BlogPost } from '@/types/content'

type BlogCardProps = {
  post: BlogPost
}

export const BlogCard = ({ post }: BlogCardProps) => (
  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-gray-100 bg-white shadow-card">
    <img
      src={post.coverImage}
      alt={post.title}
      className="h-56 w-full object-cover"
      loading="lazy"
    />
    <div className="flex flex-1 flex-col gap-3 p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-brand-accent">
        {post.readingTime}
      </p>
      <h3 className="text-xl font-semibold text-brand-dark">{post.title}</h3>
      <p className="text-sm text-brand-gray-600">{post.summary}</p>
      <div className="mt-auto flex flex-wrap gap-2 text-xs text-brand-gray-500">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-brand-light px-2 py-1">
            {tag}
          </span>
        ))}
      </div>
      <Link
        to={`/blog/${post.slug}`}
        className="text-sm font-semibold text-brand-accent underline-offset-4 hover:underline"
      >
        Read article →
      </Link>
    </div>
  </article>
)
