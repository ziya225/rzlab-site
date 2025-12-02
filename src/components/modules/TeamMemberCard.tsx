import type { TeamMember } from '@/types/content'

type TeamMemberCardProps = {
  member: TeamMember
}

export const TeamMemberCard = ({ member }: TeamMemberCardProps) => (
  <article className="flex flex-col overflow-hidden rounded-3xl border border-brand-gray-100 bg-white shadow-card">
    <img
      src={member.headshot}
      alt={member.name}
      className="h-64 w-full object-cover"
      loading="lazy"
    />
    <div className="flex flex-1 flex-col gap-2 p-6">
      <div>
        <h3 className="text-lg font-semibold text-brand-dark">{member.name}</h3>
        <p className="text-sm text-brand-gray-500">{member.role}</p>
      </div>
      <p className="text-sm text-brand-gray-600">{member.bio}</p>
      {member.socials ? (
        <div className="mt-4 flex gap-3 text-sm">
          {member.socials.linkedin ? (
            <a
              href={member.socials.linkedin}
              className="underline-offset-4 hover:underline"
            >
              LinkedIn
            </a>
          ) : null}
          {member.socials.dribbble ? (
            <a
              href={member.socials.dribbble}
              className="underline-offset-4 hover:underline"
            >
              Dribbble
            </a>
          ) : null}
          {member.socials.behance ? (
            <a
              href={member.socials.behance}
              className="underline-offset-4 hover:underline"
            >
              Behance
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  </article>
)
