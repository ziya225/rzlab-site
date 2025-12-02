import { useParams } from 'react-router-dom'
import { PageIntro } from '@/components/common/PageIntro'
import { SEO } from '@/components/SEO'
import { blogArticleCopy } from '@/data/pageCopy'
import { blogPosts } from '@/data'

export const BlogArticlePage = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find((entry) => entry.slug === slug)

  return (
    <>
      <SEO
        title={post ? post.title : 'Blog article'}
        description={post?.summary ?? blogArticleCopy.description}
        path={`/blog/${slug ?? ''}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post?.title ?? 'Article', path: `/blog/${slug ?? ''}` },
        ]}
        structuredData={
          post
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'Article',
                  headline: post.title,
                  datePublished: post.publishedAt,
                  description: post.summary,
                  author: {
                    '@type': 'Organization',
                    name: 'RZ Lab',
                  },
                },
              ]
            : []
        }
      />
      <div className="space-y-16">
        <PageIntro
          eyebrow={blogArticleCopy.eyebrow}
          title={blogArticleCopy.title}
          description={blogArticleCopy.description}
        />
        <section className="mx-auto max-w-3xl px-4 pb-24 text-brand-gray-700 sm:px-6 lg:px-8">
          {post ? (
            <>
              <p className="text-sm uppercase tracking-[0.35em] text-brand-accent">
                {post.publishedAt} · {post.readingTime}
              </p>
              <h1 className="mt-4 font-display text-4xl text-brand-dark">{post.title}</h1>
              <p className="mt-4 text-lg text-brand-gray-600">{post.summary}</p>
              <article className="prose prose-slate mt-8 max-w-none">
                <p>
                  This placeholder article shows how markdown or CMS-powered content will
                  render inside the blog template. In the final build, this block will
                  hydrate from MDX/markdown content and support code snippets, quotes,
                  callouts, and images.
                </p>
                <p>{blogArticleCopy.body}</p>
              </article>
            </>
          ) : (
            <p>
              We could not find the requested article. Return to the{' '}
              <a href="/blog" className="text-brand-accent underline">
                blog index
              </a>{' '}
              to view other stories.
            </p>
          )}
        </section>
      </div>
    </>
  )
}
