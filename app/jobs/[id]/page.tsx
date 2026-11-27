import { jobs } from '@/lib/sample-jobs';
import Link from 'next/link';
import { notFound } from 'next/navigation';


const JobsIdPage = async({params,}:{params:Promise<{id:string}>;}) => {
const {id}= await params;
const job = jobs.find((j)=> j.id === id);
if(!job)notFound();
  return (
    <main className="min-h-screen bg-black p-8 text-white">
      <Link href="/jobs" className="text-sm text-zinc-400">
  ← Back to Jobs

</Link>
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>{job.company} • {job.location}</p>
      <p>{job.salary}</p>
      <p>{job.type}</p>
      <h2 className="text-lg font-semibold">Job Description</h2>
<p className="text-zinc-400">{job.description}</p>
<h2 className="text-lg font-semibold">Requirements</h2>
<ul className="list-disc pl-5 text-zinc-400">
  {job.requirements.map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>
      <button className="btn btn-success">Apply Now</button>
    </main>
  );
};

export default JobsIdPage;