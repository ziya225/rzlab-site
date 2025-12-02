import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TeamMemberCard } from '@/components/modules/TeamMemberCard'
import { SEO } from '@/components/SEO'
import { teamCopy } from '@/data/pageCopy'
import { teamMembers } from '@/data'

export const TeamPage = () => (
  <>
    <SEO
      title="Team"
      path="/team"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Team', path: '/team' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={teamCopy.eyebrow}
        title={teamCopy.title}
        description={teamCopy.description}
      />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Leadership" description={teamCopy.body} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <SectionHeading
          title="Culture code"
          description="Accountability and momentum anchor how we collaborate with each other and our partners."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            'Document decisions to unblock async teams.',
            'Healthy velocity beats heroics—rested teams ship better.',
            'Feedback loops stay kind, candid, and focused on the work.',
            'We celebrate launches and the learning that follows.',
          ].map((value) => (
            <div
              key={value}
              className="rounded-3xl border border-brand-gray-100 bg-white p-5 shadow-card"
            >
              <p className="text-brand-gray-700">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </>
)
