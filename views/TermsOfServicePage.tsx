export function TermsOfServicePage() {
  return (
    <main className="bg-[#f5f5f7] min-h-screen px-6 py-20 flex justify-center">
      <div className="w-full max-w-[720px] text-center">

        {/* Top */}
        <p className="text-[12px] text-[#c2410c] font-medium">
          Effective date: January 1, 2026
        </p>

        <h1 className="mt-2 text-[32px] font-semibold text-gray-900">
          Terms of Service
        </h1>

        <p className="mt-3 text-[14px] text-gray-500">
          Please read these terms carefully before using PaidInternship.
        </p>

        {/* Content */}
        <div className="mt-10 text-left space-y-8 text-[14px] leading-[1.7] text-gray-600">

          <p>
            PaidInternship is built on trust. These terms exist to make sure
            both you and us are on the same page — so you can use the platform
            confidently, knowing exactly what to expect. By using
            PaidInternship, you agree to the terms outlined below. We’ve kept it
            as clear and straightforward as possible, so take a moment to read
            through before getting started.
          </p>

          <Section
            title="Acceptance of terms"
            content="By accessing or using PaidInternship, you agree to be bound by these Terms of Service. If you do not agree, please do not use the platform."
          />

          <Section
            title="Who can use PaidInternship"
            content="PaidInternship is designed for students and fresh graduates who are actively seeking paid internship opportunities. By creating an account, you confirm that the information you provide is accurate and up to date."
          />

          <Section
            title="Your account"
            content="You are responsible for maintaining the confidentiality of your account credentials. PaidInternship is not liable for any loss or damage resulting from unauthorized access to your account."
          />

          <Section
            title="Applying for internships"
            content="PaidInternship connects students with companies posting internship opportunities. We do not guarantee placement, interviews, or offers. All hiring decisions are made solely by the companies listed on the platform."
          />

          <Section
            title="Your content"
            content="By uploading your resume, portfolio, or any other files to PaidInternship, you grant us a non-exclusive license to use that content solely for the purpose of facilitating your internship applications."
          />

          <Section
            title="Prohibited conduct"
            content="You agree not to misuse the platform by submitting false information, spamming companies, or attempting to access other users’ accounts or data."
          />

          <Section
            title="Termination"
            content="PaidInternship reserves the right to suspend or terminate your account if you violate these terms, without prior notice."
          />

          <Section
            title="Changes to these terms"
            content="We may update these terms from time to time. We will notify you of any significant changes via email or an in-app notification."
          />
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <div>
      <h2 className="text-[15px] font-semibold text-gray-900 mb-2">
        {title}
      </h2>
      <p>{content}</p>
    </div>
  );
}