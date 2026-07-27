import type { TeamMember } from '../../types';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
      <div className="mb-4 h-12 w-12 rounded-full bg-gradient-to-br from-brand-500 to-slate-400" />
      <h3 className="text-xl font-semibold text-white">{member.name}</h3>
      <p className="mt-1 text-sm font-medium text-brand-100">{member.role}</p>
      <p className="mt-4 text-sm leading-7 text-slate-300">{member.bio}</p>
    </div>
  );
}
