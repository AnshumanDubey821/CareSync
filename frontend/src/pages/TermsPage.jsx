import React from 'react';

/**
 * Terms of Service (template).
 * IMPORTANT: this is a good-faith starting point, not legal advice. Have it reviewed by a qualified
 * lawyer and fill in the bracketed details before going live.
 */
const Section = ({ title, children }) => (
  <section className="space-y-2">
    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
    <div className="text-sm text-slate-600 leading-relaxed space-y-2">{children}</div>
  </section>
);

const TermsPage = () => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
    <header className="space-y-2">
      <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">Terms of Service</h1>
      <p className="text-xs text-slate-400">Last updated: [DATE]</p>
    </header>

    <Section title="1. About the service">
      <p>
        CareSync is a platform that lets patients find doctors and book appointments, and lets doctors manage
        their availability and issue digital prescriptions. CareSync is a scheduling tool; it does not itself
        provide medical advice, diagnosis or treatment.
      </p>
    </Section>

    <Section title="2. Not for emergencies">
      <p>
        Do not use CareSync in a medical emergency. Call your local emergency number (in India, 112) or go to the
        nearest hospital.
      </p>
    </Section>

    <Section title="3. Accounts">
      <p>
        You must provide accurate information and keep your credentials confidential. You are responsible for
        activity on your account. Doctors confirm that they hold the qualifications and registrations they state
        and that they are legally permitted to practise and prescribe in their jurisdiction.
      </p>
    </Section>

    <Section title="4. Appointments and fees">
      <p>
        Appointments are agreements between the patient and the doctor. Consultation fees shown are set by the
        doctor. Cancellation and rescheduling are subject to the options available in the app.
      </p>
    </Section>

    <Section title="5. Acceptable use">
      <p>
        Do not misuse the service, attempt to access data that is not yours, impersonate others, interfere with
        the platform's security, or use it for unlawful purposes. We may suspend accounts that breach these terms.
      </p>
    </Section>

    <Section title="6. Liability">
      <p>
        To the extent permitted by law, CareSync is provided "as is" and we are not liable for the medical advice,
        treatment or conduct of doctors, or for indirect or consequential losses. Nothing in these terms limits
        liability that cannot be limited by law.
      </p>
    </Section>

    <Section title="7. Governing law">
      <p>These terms are governed by the laws of India. Courts at [CITY] have jurisdiction, subject to applicable law.</p>
    </Section>

    <Section title="8. Contact">
      <p>[COMPANY LEGAL NAME], [REGISTERED ADDRESS], [SUPPORT EMAIL].</p>
    </Section>
  </div>
);

export default TermsPage;
