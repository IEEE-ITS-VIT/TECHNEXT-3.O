import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ShieldCheck, Lock, Eye, Database, FileCheck, ArrowRight, HelpCircle } from "lucide-react";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = pageMetadata("/privacy", {
  title: "Privacy Policy | BOLT 3.0, ic-ETITE'28 & TechNext '28",
  description:
    "Official Privacy Policy detailing data protection, photographic credential badging, cross-event profile synchronization, and secure data handling for BOLT 3.0, ic-ETITE'28, and TechNext '28 at VIT Vellore.",
});

export default async function PrivacyPage() {
  const { legalContent } = await getSettings();

  if (legalContent?.privacyHtml && legalContent.privacyHtml.trim()) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <div className="bg-gradient-to-br from-[#001738] via-[#002147] to-[#0A3668] text-white py-14 sm:py-18 border-b border-white/10">
          <div className="container-x max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wide uppercase text-brand-accent mb-4">
              <Lock className="h-3.5 w-3.5" />
              Data Protection, Privacy &amp; Credential Security
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif text-white">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
              Transparent disclosure of personal data collection, processing purposes, photographic badge management, and security safeguards across <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong>, in full compliance with the Digital Personal Data Protection (DPDP) Act of India and IEEE data privacy principles.
            </p>
            {legalContent.privacyUpdated && (
              <div className="mt-6 text-xs text-white/60">
                Last Updated: {legalContent.privacyUpdated} · Unified Institutional Policy
              </div>
            )}
          </div>
        </div>

        <main className="container-x max-w-5xl py-12 sm:py-16">
          <div
            className="prose prose-slate max-w-none rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: legalContent.privacyHtml }}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* ─── Hero Header ─── */}
      <div className="bg-gradient-to-br from-[#001738] via-[#002147] to-[#0A3668] text-white py-14 sm:py-18 border-b border-white/10">
        <div className="container-x max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wide uppercase text-brand-accent mb-4">
            <Lock className="h-3.5 w-3.5" />
            Data Protection, Privacy &amp; Credential Security
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif text-white">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            Transparent disclosure of personal data collection, processing purposes, photographic badge management, and security safeguards across <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong>, in full compliance with the Digital Personal Data Protection (DPDP) Act of India and IEEE data privacy principles.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/60">
            <span>Effective Date: 1 November 2026</span>
            <span>•</span>
            <span>Last Updated: 29 November 2026</span>
            <span>•</span>
            <span>Unified Institutional Policy</span>
          </div>
        </div>
      </div>

      {/* ─── Quick Navigation Pills ─── */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs">
        <div className="container-x max-w-5xl py-3 overflow-x-auto">
          <div className="flex items-center gap-2 text-xs font-semibold whitespace-nowrap text-slate-600">
            <span className="text-slate-400 font-bold uppercase mr-1">Sections:</span>
            <a href="#data-collected" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">1. Data Collected</a>
            <a href="#purposes" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">2. Purpose of Use</a>
            <a href="#unified-system" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">3. Unified Identity</a>
            <a href="#photo-badging" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">4. Photo &amp; Badging</a>
            <a href="#payments" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">5. Payment Data</a>
            <a href="#security" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">6. Security &amp; Storage</a>
            <a href="#rights" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">7. Your Rights</a>
          </div>
        </div>
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="container-x max-w-5xl py-12 space-y-12">
        {/* Section 1 */}
        <section id="data-collected" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">01</span>
            <h2 className="text-xl font-bold text-slate-900">Personal Data We Collect</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            To facilitate event accreditation, institutional security, and hackathon administration, we collect the following categories of information:
          </p>
          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Account &amp; Contact Details</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Full name (as printed on credentials and certificates), primary academic/work email address, contact telephone number, city, and cryptographic password hashes.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Academic &amp; Institutional Credentials</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Institution / university affiliation, school, department, student registration number, college roll number, faculty/employee ID, and IEEE membership number.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Official Identity Verification</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Indian Government Identity Number (Aadhaar / Voter ID / Govt ID) for domestic delegates, or Passport Number for foreign delegates, required for campus security clearance.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Portraits &amp; Photographic Badging</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Passport-style front-facing facial photographs uploaded by delegates, hackathon participants, or committee members, used solely for official credential badge generation and verification.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section id="purposes" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">02</span>
            <h2 className="text-xl font-bold text-slate-900">Purpose and Legal Basis of Processing</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Your data is processed strictly in accordance with institutional educational mandates, event contracts, and legitimate academic purposes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Event Accreditation &amp; Check-In:</strong> Verifying registration validity, allocating badges with scannable barcodes, and managing technical session attendance.
              </li>
              <li>
                <strong>Hackathon Administration:</strong> Managing team rosters, mentor assignments, project repositories, and jury evaluations.
              </li>
              <li>
                <strong>Tax &amp; Invoice Compliance:</strong> Generating digitally verifiable GST invoices, payment confirmations, and audit logs required by statutory accounting standards.
              </li>
              <li>
                <strong>Certificate Generation:</strong> Issuing verifiable digital certificates of participation, presentation, and winner awards.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section id="unified-system" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">03</span>
            <h2 className="text-xl font-bold text-slate-900">Unified Multi-Event Identity &amp; Cross-Portal Access</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            To provide a cohesive participant experience, <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong> share a centralized user identity database:
          </p>
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs text-slate-700 space-y-2">
            <p className="font-bold text-blue-950">
              Cross-Platform Operational Model:
            </p>
            <p className="leading-relaxed">
              When you create an account on any of the three websites, your profile is accessible across all three portals without requiring separate passwords. Your registered events across the conference, hackathon, and expo are aggregated into a single scannable credential badge. Your data is managed by the single unified organizing secretariat at VIT Vellore.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section id="photo-badging" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">04</span>
            <h2 className="text-xl font-bold text-slate-900">Photographic Data &amp; Security Badging</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Uploaded portrait photographs are handled with rigorous confidentiality safeguards:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Purpose-Bound Usage:</strong> Portrait images are used exclusively for credential printing on official badges and for real-time visual identity verification at campus entry gates.
              </li>
              <li>
                <strong>Optimized Compression:</strong> Images are processed client-side via the interactive cropper, scaled to 3:4 portrait ratio (360 x 480 px), and stored securely.
              </li>
              <li>
                <strong>No Commercial or Biometric Sharing:</strong> Facial photographs are never shared with third-party advertisers, AI training pipelines, or non-academic entities.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5 */}
        <section id="payments" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">05</span>
            <h2 className="text-xl font-bold text-slate-900">Payment Information &amp; Transaction Handling</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              We do not collect or store full credit card numbers, CVVs, or internet banking passwords. All online financial remittances are processed directly by certified third-party payment gateways conforming to PCI-DSS Level 1 security standards.
            </p>
          </div>
        </section>

        {/* Section 6 */}
        <section id="security" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">06</span>
            <h2 className="text-xl font-bold text-slate-900">Data Storage, Cloudflare Infrastructure &amp; Security</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              All data transmitted is encrypted using TLS 1.3. Database queries are executed through an isolated Cloudflare worker gateway utilizing strict parameterization to prevent unauthorized access.
            </p>
          </div>
        </section>

        {/* Section 7 */}
        <section id="rights" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">07</span>
            <h2 className="text-xl font-bold text-slate-900">Your Rights &amp; Grievance Redressal</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Under the Digital Personal Data Protection Act, you have the right to access, review, and request rectification of personal information. For any privacy inquiries, contact the Secretariat at:
            </p>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs font-mono text-slate-800">
              Organizing Secretariat &amp; Data Protection Desk<br />
              School of Computer Science Engineering and Information Systems (SCORE)<br />
              Vellore Institute of Technology, Katpadi, Vellore, Tamil Nadu 632014, India<br />
              Email: <strong>icetiteconference@vit.ac.in</strong>
            </div>
          </div>
        </section>

        {/* Support Box */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-[#002147] p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-lg font-bold">Review Our Terms &amp; Conditions</h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Learn more about author guidelines, hackathon submission criteria, and event codes of conduct.
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-2.5 text-xs font-bold text-white transition-all"
            >
              Terms &amp; Conditions
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
