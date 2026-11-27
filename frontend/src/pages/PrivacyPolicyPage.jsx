import React from 'react';

/**
 * Privacy Policy (template).
 * IMPORTANT: this is a good-faith starting point, not legal advice. Have it reviewed by a qualified
 * lawyer against India's Digital Personal Data Protection Act, 2023 (and any other law that applies
 * to you) and fill in the bracketed company details before going live.
 */
const Section = ({ title, children }) => (
  <section className="space-y-2">
    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
    <div className="text-sm text-slate-600 leading-relaxed space-y-2">{children}</div>
  </section>
);

const PrivacyPolicyPage = () => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
    <header className="space-y-2">
      <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">Privacy Policy</h1>
      <p className="text-xs text-slate-400">Last updated: [DATE]</p>
    </header>

    <Section title="1. Who we are">
      <p>
        CareSync ("we", "us") is operated by [COMPANY LEGAL NAME], [REGISTERED ADDRESS]. For any privacy
        question, or to exercise your rights, contact our grievance officer at [PRIVACY EMAIL].
      </p>
    </Section>

    <Section title="2. Information we collect">
      <p>
        Account details (name, email, phone number, password stored only as a salted hash); health-related
        information you choose to provide (date of birth, gender, blood group, emergency contact, medical
        history); appointment records; prescriptions issued by your doctor; and, for doctors, professional
        details (specialization, qualifications, experience, location, fees).
      </p>
      <p>
        If you sign in with Google we receive your name, email address and Google account identifier. We also
        process technical data such as IP address for security and abuse prevention.
      </p>
    </Section>

    <Section title="3. How we use it">
      <p>
        To create and secure your account, schedule and manage appointments, let doctors issue prescriptions,
        send appointment confirmations and reminders, prevent fraud and abuse, and comply with legal obligations.
        We do not sell your personal data.
      </p>
    </Section>

    <Section title="4. Who can see your data">
      <p>
        Your doctor can see the appointment and health details relevant to your consultations. Platform
        administrators can access records only to operate and support the service. We use service providers
        (hosting, email delivery, and Google Maps / Places for location features) who process data on our behalf.
      </p>
    </Section>

    <Section title="5. Retention and security">
      <p>
        We keep personal data for as long as your account is active and as required by applicable law
        ([RETENTION PERIOD]). Data is transmitted over encrypted connections and access is restricted by
        role-based controls. No system is perfectly secure; please use a strong, unique password.
      </p>
    </Section>

    <Section title="6. Your rights">
      <p>
        Subject to applicable law you may request access to, correction of, or deletion of your personal data,
        withdraw consent, and nominate another person to exercise these rights on your behalf. Contact us at
        [PRIVACY EMAIL]; we will respond within the period required by law.
      </p>
    </Section>

    <Section title="7. Children">
      <p>
        CareSync is intended for adults. Where a parent or guardian books care for a minor, they are responsible
        for the information provided and for giving consent on the minor's behalf.
      </p>
    </Section>

    <Section title="8. Changes">
      <p>We will post updates to this policy on this page and change the date above.</p>
    </Section>
  </div>
);

export default PrivacyPolicyPage;
