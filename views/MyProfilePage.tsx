import {
  profileSkills,
  qualifications,
  socialProfiles,
  uploadedDocuments,
} from "@/data/settings";
import { SettingsSectionRow } from "@/components/SettingsSectionRow";
import { Field, SelectField } from "@/components/Fields";
import {
  CertificateIcon,
  FacebookIcon,
  FileIcon,
  GraduationIcon,
  LinkedinIcon,
  MoreVerticalIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  TrophyIcon,
  UploadIcon,
} from "@/components/Icons";
import { SectionActions } from "@/components/SectionActions";

export function MyProfilePage() {
  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[var(--heading)]">
            My profile
          </h2>
          <p className="mt-2 text-[16px] text-[var(--text-muted)]">
            Update your photo and personal details here.
          </p>
        </div>
        <SectionActions />
      </div>

      <div className="divide-y divide-[var(--border)]">
        <SettingsSectionRow
          title="Photo"
          content={
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-22 w-22 items-center justify-center rounded-full bg-[linear-gradient(180deg,#eadfd8,#cbb29f)] text-xl font-semibold text-[#774825]">
                KK
              </div>
              <button className="rounded-[10px] border border-[var(--border-strong)] bg-white px-4 py-3 text-[15px] font-semibold text-[#4d5460]">
                Update photo
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#ffb6a3] text-[#d24512]">
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          }
        />

        <SettingsSectionRow
          title="Personal info"
          description="Add your personal information."
          content={
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="First name" value="Koo" />
              <Field label="Last name" value="Kingston" />
              <Field label="Email address" value="kingstonkoo@gmail.com" />
              <Field label="Contact number" value="CAM  +855 17 789 501" />
              <div className="md:col-span-2">
                <Field
                  label="Address"
                  value="2nd Bridge Prek Leap, National Road Number 6, Phnom Penh, Cambodia"
                />
              </div>
            </div>
          }
        />

        <SettingsSectionRow
          title="Professional role & Skills"
          description="Showcase your professional skills and expertise."
          content={
            <div className="space-y-6">
              <Field label="Professional role" value="Product Designer" />
              <div>
                <Field label="Skills" value="User Experience Research" />
                <div className="mt-3 flex flex-wrap gap-2">
                  {profileSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[6px] bg-[#f1f2f4] px-3 py-2 text-[14px] text-[#505764]"
                    >
                      {skill} x
                    </span>
                  ))}
                </div>
              </div>
            </div>
          }
        />

        <SettingsSectionRow
          title="Bio"
          description="Write an attractive introduction"
          content={
            <div>
              <Field
                label="Bio"
                multiline
                value="I'm a Branding & UX/UI Designer, Co-founder, and Entrepreneur who turns ideas into simple and usable digital products. I focus on UX first, with clean UI, Business strategy, how products grow, and how they create real value. I believe people have far more potential than they realize - they just need clarity, the right systems, and the courage to start."
              />
              <p className="mt-2 text-[14px] text-[#646c79]">300/300 characters</p>
            </div>
          }
        />

        <SettingsSectionRow
          title="Qualifications"
          description="Add your education, certificates, achievements, and awards"
          content={
            <div className="space-y-5">
              {qualifications.map((item) => (
                <div
                  key={`${item.icon}-${item.title}`}
                  className="rounded-[14px] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#fff1e0] text-[var(--brand)]">
                      {item.icon === "education" ? (
                        <GraduationIcon className="h-7 w-7" />
                      ) : item.icon === "certificate" ? (
                        <CertificateIcon className="h-7 w-7" />
                      ) : (
                        <TrophyIcon className="h-7 w-7" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[18px] font-semibold text-[var(--heading)]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[15px] text-[var(--text-muted)]">
                            {item.source}
                          </p>
                        </div>
                        <button type="button" className="text-[#808897]">
                          <MoreVerticalIcon className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-[6px] px-3 py-2 text-[13px] ${
                              tag.includes("Education") ||
                              tag.includes("Certificate") ||
                              tag.includes("Award")
                                ? "bg-[#fff1e0] text-[var(--brand)]"
                                : "bg-[#f1f2f4] text-[#505764]"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="mt-5 max-w-[720px] text-[15px] leading-8 text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-white px-4 py-3 text-[15px] font-semibold text-[#4d5460]"
              >
                <PlusIcon className="h-5 w-5" />
                Add qualification
              </button>
            </div>
          }
        />

        <SettingsSectionRow
          title="Documents"
          description="Add and manage your CV/Resume and cover letter"
          content={
            <div className="space-y-5">
              <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] bg-white px-6 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#faf4ee] text-[var(--text-muted)]">
                  <UploadIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-[18px] font-semibold text-[var(--heading)]">
                  Drag and drop or select document to upload
                </h3>
                <p className="mt-2 text-[15px] text-[var(--text-muted)]">
                  Your document will be private until you publish them
                </p>
                <button
                  type="button"
                  className="mt-5 rounded-[10px] border border-[var(--border-strong)] bg-white px-4 py-3 text-[15px] font-semibold text-[#4d5460]"
                >
                  Select document
                </button>
                <div className="mt-6 flex flex-col gap-2 text-left text-[14px] text-[var(--text-muted)] md:flex-row md:justify-between">
                  <span>Supported format: DOC, PDF, PPTX</span>
                  <span>Maximum size: 500MB</span>
                </div>
              </div>

              {uploadedDocuments.map((document, index) => (
                <div
                  key={`${document.name}-${index}`}
                  className={`rounded-[14px] border p-5 ${
                    document.active
                      ? "border-[#ff8b5a] bg-white"
                      : "border-[var(--border)] bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff1e0] text-[var(--brand)]">
                        <FileIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[16px] font-medium text-[var(--heading)]">
                          {document.name}
                        </p>
                        <p className="mt-1 text-[15px] text-[var(--text-muted)]">
                          {document.size}
                        </p>
                      </div>
                    </div>

                    {document.active ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--brand)] text-[11px] text-white">
                        ✓
                      </div>
                    ) : (
                      <button type="button" className="text-[#808897]">
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <div className="h-2 flex-1 rounded-full bg-[#f1f2f4]">
                      <div
                        className="h-2 rounded-full bg-[var(--brand)]"
                        style={{ width: `${document.progress}%` }}
                      />
                    </div>
                    <span className="text-[15px] text-[#4f5663]">
                      {document.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          }
        />

        <SettingsSectionRow
          title="Social profiles"
          content={
            <div className="space-y-6">
              {socialProfiles.map((profile) => (
                <div
                  key={profile.network}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    {profile.network === "LinkedIn" ? (
                      <LinkedinIcon className="h-7 w-7 text-[#0a66c2]" />
                    ) : (
                      <FacebookIcon className="h-7 w-7 text-[#1877f2]" />
                    )}
                    <div>
                      <p className="text-[16px] font-medium text-[var(--brand)]">
                        {profile.handle}
                      </p>
                      <p className="mt-1 text-[15px] text-[var(--text-muted)]">
                        {profile.network}
                      </p>
                    </div>
                  </div>

                  <button type="button" className="text-[#808897]">
                    <PencilIcon className="h-5 w-5" />
                  </button>
                </div>
              ))}

              <div className="grid gap-4 md:grid-cols-[1fr_240px_auto] md:items-end">
                <Field label="Social links" value="@realkingstonkoo" />
                <SelectField label=" " value="Facebook" />
                <button
                  type="button"
                  className="h-12 w-12 self-end rounded-[10px] border border-transparent text-[#808897]"
                >
                  X
                </button>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-white px-4 py-3 text-[15px] font-semibold text-[#4d5460]"
              >
                <PlusIcon className="h-5 w-5" />
                Add social links
              </button>
            </div>
          }
        />
      </div>

      <div className="mt-8 flex justify-end">
        <SectionActions />
      </div>
    </div>
  );
}
