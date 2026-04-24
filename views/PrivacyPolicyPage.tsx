export function PrivacyPolicyPage() {
  return (
    <main className="bg-[#f5f5f7] min-h-screen px-6 py-20 flex justify-center">
      <div className="w-full max-w-[720px] text-center">

        <p className="text-[12px] text-[#c2410c] font-medium">
          Effective date: January 1, 2026
        </p>

        <h1 className="mt-2 text-[32px] font-semibold text-gray-900">
          Privacy Policy
        </h1>

        <p className="mt-3 text-[14px] text-gray-500">
          We keep it simple — here’s exactly how we handle your data.
        </p>

        {/* Content */}
        <div className="mt-10 text-left space-y-8 text-[14px] leading-[1.7] text-gray-600">

          <p>
            Your privacy is not something we take lightly. At PaidInternship, we
            only collect what we need, use it only to help you find the right
            internship, and never sell it to anyone. This page breaks down
            exactly what data we collect, why we collect it, and how we protect
            it — in plain language, no legal maze. If you ever have questions,
            we’re always just an email away.
          </p>

          <Section
            title="Introduction"
            content="At PaidInternship, your privacy matters. This Privacy Policy explains what information we collect, how we use it, and how we keep it safe."
          />

          <Section
            title="Information we collect"
            content="We collect information you provide directly to us, including your name, email address, contact number, resume, portfolio, and any other details you add to your profile. We also collect usage data such as pages visited, searches made, and applications submitted."
          />

          <Section
            title="How we use your information"
            content="We use your information to match you with relevant internship opportunities, improve the platform experience, send you notifications about new internships and application updates, and communicate important platform updates."
          />

          <Section
            title="Sharing your information"
            content="We share your profile and application data only with companies you apply to on the platform. We do not sell your personal information to third parties, ever."
          />

          <Section
            title="Data storage and security"
            content="Your data is stored securely and protected using industry-standard encryption. We take reasonable measures to prevent unauthorized access, disclosure, or loss of your information."
          />

          <Section
            title="Cookies"
            content="PaidInternship uses cookies to improve your browsing experience and remember your preferences. You can manage your cookie settings at any time through your account settings."
          />

          <Section
            title="Your rights"
            content="You have the right to access, update, or delete your personal information at any time. You can do this directly from your account settings or by contacting us."
          />

          <Section
            title="Data retention"
            content="We retain your data for as long as your account is active. If you delete your account, we will remove your personal information within 30 days."
          />

          <Section
            title="Children’s privacy"
            content="PaidInternship is not intended for users under the age of 16. We do not knowingly collect personal information from anyone under 16."
          />

          <Section
            title="Changes to this policy"
            content="We may update this Privacy Policy from time to time. We will notify you of any significant changes via email notification."
          />

        </div>
      </div>
    </main>
  );
}

/* Reusable section component */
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