import { jobs } from "@/lib/sample-jobs";
import Link from "next/link";



const jobTypes = ["Full-time", "Contract", "Hybrid", "Remote"];

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; type?: string | string[] }>;
}) {
  const { query = "", type = [] } = await searchParams;

  // একটা টিক দিলে string, একাধিক দিলে array আসে, তাই সবসময় array বানাচ্ছি
  const selected = Array.isArray(type) ? type : [type];

  const results = jobs.filter((job) => {
    const matchesQuery = job.title.toLowerCase().includes(query.toLowerCase());
    const matchesType = selected.length === 0 || selected.includes(job.type);
    return matchesQuery && matchesType;
  });

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-white">
      <form className="mx-auto max-w-5xl space-y-6">
        <div className="flex gap-2 rounded-xl border border-zinc-800 p-3">
          <input
            name="query"
            defaultValue={query}
            placeholder="Search by job title..."
            className="min-w-0 flex-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm"
          />
          <button className="rounded-lg bg-white px-4 text-sm font-medium text-black">
            Search Jobs
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-[200px_1fr]">
          <aside className="h-fit space-y-3 rounded-xl border border-zinc-800 p-4">
            <h2 className="font-semibold">Job Type</h2>
            {jobTypes.map((item) => (
              <label key={item} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="type"
                  value={item}
                  defaultChecked={selected.includes(item)}
                />
                {item}
              </label>
            ))}
            <button className="w-full rounded-lg bg-zinc-800 py-2 text-sm">
              Apply Filter
            </button>
          </aside>

          <section className="space-y-3">
            <p className="font-semibold">Found {results.length} Jobs</p>
            {results.map((job) => (
              <article key={job.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-5">
                <h3 className="font-semibold">
                <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                </h3>
                <p className="text-sm text-zinc-400">{job.company} • {job.location}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-zinc-900 px-2 py-1">{job.salary}</span>
                  <span className="rounded bg-zinc-900 px-2 py-1">{job.type}</span>
                </div>
                <Link
                  href={`/jobs/${job.id}`}
                  className="mt-4 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
                >
                  View Details
                </Link>
              </article>
            ))}
          </section>
        </div>
      </form>
    </main>
  );
}