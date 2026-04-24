type Props = {
  job: any;
};

export default function JobDescription({ job }: Props) {
  return (
    <div className="space-y-8">

      <section>
        <h2 className="mb-2 font-semibold text-gray-900">
          Job overview
        </h2>
        <p className="text-sm leading-relaxed text-gray-600">
          {job.overview}
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-semibold text-gray-900">
          Responsibilities
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600">
          {job.responsibilities.map((item: string, i: number) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 font-semibold text-gray-900">
          Qualifications
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-gray-600">
          {job.qualifications.map((item: string, i: number) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 font-semibold text-gray-900">
          Skills
        </h2>

        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill: string, i: number) => (
            <span
              key={i}
              className="rounded-md bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}