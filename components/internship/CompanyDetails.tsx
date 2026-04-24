type Props = {
  job: any;
};

export default function CompanyDetails({ job }: Props) {
  return (
    <div className="space-y-8 text-sm text-gray-600">

      {/* COMPANY BACKGROUND */}
      <section>
        <h2 className="mb-2 text-base font-semibold text-gray-900">
          Company background Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi id vel distinctio, saepe voluptatum voluptatibus adipisci tempore quo quas earum iusto libero excepturi recusandae ipsum provident voluptate nihil labore veniam, aperiam numquam, nulla tempora cupiditate? Tempore quaerat optio impedit ullam. Sit recusandae consequatur maiores, illum architecto commodi consectetur nam ipsa fugiat esse mollitia exercitationem, eum fugit explicabo dolorum reprehenderit accusamus cum quibusdam minus deleniti doloribus numquam voluptates aspernatur! Officia officiis velit cumque porro repellat inventore a aliquid alias cupiditate recusandae ipsa aperiam rem amet dolore in voluptatibus fugiat numquam placeat, assumenda obcaecati odit sit sed? Iusto ipsam fugit doloremque sit!
        </h2>
        <p className="leading-relaxed">
          {job.companyDetails?.background ||
            "Company background information goes here."}
        </p>
      </section>

      {/* MISSION */}
      <section>
        <h2 className="mb-2 text-base font-semibold text-gray-900">
          Mission
        </h2>
        <p>
          {job.companyDetails?.mission ||
            "Mission statement goes here."}
        </p>
      </section>

      {/* VISION */}
      <section>
        <h2 className="mb-2 text-base font-semibold text-gray-900">
          Vision
        </h2>
        <p>
          {job.companyDetails?.vision ||
            "Vision statement goes here."}
        </p>
      </section>

      {/* CORE VALUES */}
      <section>
        <h2 className="mb-2 text-base font-semibold text-gray-900">
          Core values
        </h2>

        <ul className="list-disc space-y-2 pl-5">
          {(job.companyDetails?.values || []).map(
            (value: string, i: number) => (
              <li key={i}>{value}</li>
            )
          )}
        </ul>
      </section>

      {/* CULTURE IMAGES */}
      <section>
        <h2 className="mb-3 text-base font-semibold text-gray-900">
          Work Environment & Culture
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* BIG IMAGE */}
          <div className="md:col-span-2">
            <img
              src={job.companyDetails?.images?.[0]}
              alt="culture"
              className="h-64 w-full rounded-xl object-cover"
            />
          </div>

          {/* SMALL IMAGES */}
          <img
            src={job.companyDetails?.images?.[1]}
            alt="culture"
            className="h-48 w-full rounded-xl object-cover"
          />

          <img
            src={job.companyDetails?.images?.[2]}
            alt="culture"
            className="h-48 w-full rounded-xl object-cover"
          />
        </div>
      </section>
    </div>
  );
}