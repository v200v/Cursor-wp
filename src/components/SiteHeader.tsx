type SiteHeaderProps = {
  name: string;
  role: string;
  company: string;
  email: string;
  summary: string;
};

export default function SiteHeader({
  name,
  role,
  company,
  email,
  summary,
}: SiteHeaderProps) {
  return (
    <header className="rounded-3xl bg-zinc-950 px-6 py-8 text-zinc-50 shadow-xl md:px-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-lg font-bold text-zinc-900">
            {name.slice(0, 1)}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
            <p className="text-sm text-zinc-300">
              {role} · {company}
            </p>
          </div>
        </div>
        <a
          className="inline-flex w-fit rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-7 text-zinc-200 md:text-base">
        {summary}
      </p>
    </header>
  );
}
