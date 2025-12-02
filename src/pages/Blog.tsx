import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BlogCard } from '@/components/modules/BlogCard'
import { SEO } from '@/components/SEO'
import { blogCopy } from '@/data/pageCopy'
import { blogPosts } from '@/data'

export const BlogPage = () => (
  <>
    <SEO
      title="Insight Library"
      path="/blog"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={blogCopy.eyebrow}
        title={blogCopy.title}
        description={blogCopy.description}
      />
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <SectionHeading title="Latest posts" description={blogCopy.body} />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-brand-dark/5 p-6 text-brand-gray-600">
          <p>
            Want to write for the RZ Lab journal?{' '}
            <Link
              to="/contact"
              className="font-semibold text-brand-accent underline-offset-4 hover:underline"
            >
              Reach out
            </Link>{' '}
            with a pitch.
          </p>
        </div>
      </section>
    </div>
  </>
)
