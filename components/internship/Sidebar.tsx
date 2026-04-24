type Props = {
  job: any;
};

export default function Sidebar({ job }: Props) {
  return (
    <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <p className="text-sm text-gray-500">
        {job.location}, Cambodia
      </p>

      <p className="mt-4 text-2xl font-bold text-gray-900">
        {job.salary}
        <span className="ml-1 text-sm font-normal text-gray-400">
          /month
        </span>
      </p>

      <p className="text-xs text-gray-400">Allowance</p>

      {/* CONTACT / SOCIAL MOCK */}
      <div className="mt-4 flex gap-3 text-gray-400">
        <div className="h-8 w-8 rounded-full bg-gray-100" />
        <div className="h-8 w-8 rounded-full bg-gray-100" />
        <div className="h-8 w-8 rounded-full bg-gray-100" />
        <div className="h-8 w-8 rounded-full bg-gray-100" />
      </div>

      {/* EMAIL */}
      <div className="mt-5 text-sm text-gray-600">
        {job.company.email}
      </div>

      {/* PHONE */}
      <div className="text-sm text-gray-600">
        {job.company.phone}
      </div>

      {/* CATEGORY */}
      <div className="mt-3 text-sm text-gray-600">
        {job.company.category}
      </div>

      {/* DATES */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <div>
          <span className="font-medium">Posted:</span>{" "}
          {job.company.postedDate}
        </div>
        <div>
          <span className="font-medium">Deadline:</span>{" "}
          {job.company.deadline}
        </div>
      </div>

      {/* BUTTON */}
      <button className="mt-6 w-full rounded-lg bg-[#d9480f] py-3 text-sm font-semibold text-white hover:opacity-90">
        Apply for this job
      </button>
    </div>
  );
}