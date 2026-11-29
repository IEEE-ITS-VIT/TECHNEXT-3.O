import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ShieldCheck, FileText, CheckCircle2, ArrowRight, HelpCircle } from "lucide-react";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = pageMetadata("/terms", {
  title: "Terms and Conditions | BOLT 3.0, ic-ETITE'28 & TechNext '28",
  description:
    "Official Terms and Conditions governing participation, hackathon regulations, and unified credentials across BOLT 3.0, ic-ETITE'28, and TechNext '28 at VIT Vellore.",
});

export default async function TermsPage() {
  const { legalContent } = await getSettings();

  if (legalContent?.termsHtml && legalContent.termsHtml.trim()) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <div className="bg-gradient-to-br from-[#001738] via-[#002147] to-[#0A3668] text-white py-14 sm:py-18 border-b border-white/10">
          <div className="container-x max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wide uppercase text-brand-accent mb-4">
              <FileText className="h-3.5 w-3.5" />
              Institutional Regulations &amp; Participation Guidelines
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif text-white">
              Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
              Unified regulations governing hackathon participants, conference delegates, and industrial exhibitors across <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong>, organized by the IEEE Information Theory Society Student Chapter and the School of Computer Science Engineering and Information Systems (SCORE), Vellore Institute of Technology, Vellore.
            </p>
            {legalContent.termsUpdated && (
              <div className="mt-6 text-xs text-white/60">
                Last Updated: {legalContent.termsUpdated} · Applies across all 3 portals
              </div>
            )}
          </div>
        </div>

        <main className="container-x max-w-5xl py-12 sm:py-16">
          <div
            className="prose prose-slate max-w-none rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: legalContent.termsHtml }}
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
            <FileText className="h-3.5 w-3.5" />
            Institutional Regulations &amp; Participation Guidelines
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed">
            Unified regulations governing hackathon participants, conference delegates, and industrial exhibitors across <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong>, organized by the IEEE Information Theory Society Student Chapter and the School of Computer Science Engineering and Information Systems (SCORE), Vellore Institute of Technology, Vellore. Technically co-sponsored by IEEE.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/60">
            <span>Effective Date: 1 November 2026</span>
            <span>•</span>
            <span>Last Updated: 29 November 2026</span>
            <span>•</span>
            <span>Applies across all 3 portals</span>
          </div>
        </div>
      </div>

      {/* ─── Quick Navigation Pills ─── */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs">
        <div className="container-x max-w-5xl py-3 overflow-x-auto">
          <div className="flex items-center gap-2 text-xs font-semibold whitespace-nowrap text-slate-600">
            <span className="text-slate-400 font-bold uppercase mr-1">Sections:</span>
            <a href="#unified-framework" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">1. Unified Framework</a>
            <a href="#user-accounts" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">2. Accounts</a>
            <a href="#bolt-rules" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">3. BOLT 3.0 Hackathon</a>
            <a href="#conference-rules" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">4. ic-ETITE&apos;28</a>
            <a href="#technext-rules" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">5. TechNext &apos;28</a>
            <a href="#credentials-badging" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">6. Badging &amp; ID</a>
            <a href="#payments-refunds" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">7. Payments &amp; Refunds</a>
            <a href="#conduct-ethics" className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors">8. Conduct &amp; Ethics</a>
          </div>
        </div>
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="container-x max-w-5xl py-12 space-y-12">
        {/* Section 1 */}
        <section id="unified-framework" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">01</span>
            <h2 className="text-xl font-bold text-slate-900">Scope &amp; Unified Multi-Event Framework</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            These Terms &amp; Conditions constitute a legally binding agreement between you (&ldquo;User&rdquo;, &ldquo;Hacker&rdquo;, &ldquo;Delegate&rdquo;, or &ldquo;Exhibitor&rdquo;) and <strong>Vellore Institute of Technology (VIT)</strong>, Vellore, Tamil Nadu, India, governing your access to and use of the following official event portals:
          </p>
          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">National Hackathon</span>
              <h3 className="font-bold text-slate-900 mt-1">BOLT 3.0</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-normal">
                Flagship 36-hour national hackathon organized by the IEEE Information Theory Society Student Chapter and SCORE at VIT Vellore.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
              <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wider block">Academic Conference</span>
              <h3 className="font-bold text-slate-900 mt-1">ic-ETITE&apos;28</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-normal">
                Third International Conference on Emerging Trends in Information Technology and Engineering, technically co-sponsored by IEEE.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">Technical Expo</span>
              <h3 className="font-bold text-slate-900 mt-1">TechNext &apos;28</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-normal">
                National industrial exposition, startup showcase, and collegiate project exhibition held concurrently at VIT Vellore.
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 pt-1">
            By creating an account, registering for any track, submitting a paper, booking a stall, or checking in on campus, you agree to comply with all provisions herein and with the institutional policies of Vellore Institute of Technology.
          </p>
        </section>

        {/* Section 2 */}
        <section id="user-accounts" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">02</span>
            <h2 className="text-xl font-bold text-slate-900">Unified Account &amp; Single Sign-On Access</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              A single unified account operates seamlessly across <strong>BOLT 3.0</strong>, <strong>ic-ETITE&apos;28</strong>, and <strong>TechNext &apos;28</strong>. Creating an account on any one portal grants access across all three platforms using identical email and password credentials.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Credential Accuracy:</strong> You agree to provide accurate, current, and complete personal and institutional information during account creation. All names must match official government photographic identification for certificate and entry credential generation.
              </li>
              <li>
                <strong>Account Responsibility:</strong> You are solely responsible for maintaining the confidentiality of your account credentials and for all activities conducted thereunder.
              </li>
              <li>
                <strong>Multi-Event Registration:</strong> Your unified profile automatically collates your participation across all three events onto a single scannable credential badge.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section id="bolt-rules" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">03</span>
            <h2 className="text-xl font-bold text-slate-900">BOLT 3.0 National Hackathon Regulations</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Participants in the BOLT 3.0 Hackathon must strictly adhere to fair play and developmental standards:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Team Composition:</strong> Teams must consist of 2 to 4 registered undergraduate or postgraduate students. Cross-institutional teams are permitted. Team codes must not be shared outside of registered team members.
              </li>
              <li>
                <strong>Original Intellectual Property:</strong> All codebase development, architectures, and design prototypes submitted for evaluation must be developed during the official hackathon hacking window. Pre-built codebases or plagiarized GitHub repositories will result in immediate disqualification.
              </li>
              <li>
                <strong>Hardware &amp; API Usage:</strong> Open-source libraries, publicly accessible APIs, and hardware peripherals are permitted provided they are documented and cited in the final submission documentation.
              </li>
              <li>
                <strong>Jury Evaluation &amp; Prize Distribution:</strong> Decisions of the judging panel and mentor jury are final and binding. Cash prizes and awards will be disbursed following post-hackathon verification of student credentials and tax documentation.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 4 */}
        <section id="conference-rules" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">04</span>
            <h2 className="text-xl font-bold text-slate-900">ic-ETITE&apos;28 Academic Conference Regulations</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Authors and conference delegates are bound by academic standards:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Peer Review:</strong> All papers submitted through Microsoft CMT undergo double-blind peer review by the Technical Programme Committee.
              </li>
              <li>
                <strong>Author Registration:</strong> For accepted papers to be published in IEEE Xplore, at least one author must register at the full rate and present the paper during the conference.
              </li>
              <li>
                <strong>No-Show Policy:</strong> Papers not presented will be excluded from IEEE Xplore indexing in accordance with IEEE policies.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 5 */}
        <section id="technext-rules" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">05</span>
            <h2 className="text-xl font-bold text-slate-900">TechNext &apos;28 Technical Expo &amp; Exhibition Regulations</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              Exhibitors and startups agree to comply with stall allocation policies, operational safety requirements, and campus electrical regulations. Open flames and hazardous materials are strictly prohibited.
            </p>
          </div>
        </section>

        {/* Section 6 */}
        <section id="credentials-badging" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">06</span>
            <h2 className="text-xl font-bold text-slate-900">Identification Credentials, Photos &amp; Security Badging</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              For security and entry badge printing at VIT Vellore:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Identity Proof:</strong> Indian delegates must submit a valid Government Identity Number (Aadhaar or Government ID). Foreign delegates must provide a valid Passport Number.
              </li>
              <li>
                <strong>Photo Badging:</strong> All participants must upload a clear front-facing portrait photograph, which will be printed on the official ID card alongside a scannable verification barcode.
              </li>
              <li>
                <strong>Mandatory Badge Display:</strong> Badges must be worn at all times while on the VIT Vellore campus for entry verification.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 7 */}
        <section id="payments-refunds" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">07</span>
            <h2 className="text-xl font-bold text-slate-900">Fee Structure, Payments &amp; Cancellation Policy</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <ul className="list-disc pl-5 space-y-2 text-slate-700">
              <li>
                <strong>Fee Remittance:</strong> All registration and booking fees must be settled in full through authorized institutional payment gateways or designated bank transfers.
              </li>
              <li>
                <strong>Discount Validation:</strong> IEEE member discounts require a valid active IEEE membership number.
              </li>
              <li>
                <strong>Invoices:</strong> Official GST-compliant receipts bearing unique barcodes are issued electronically upon payment confirmation.
              </li>
              <li>
                <strong>Refunds:</strong> Event registrations and stall bookings are non-refundable once confirmed, due to pre-committed logistical expenditures.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 8 */}
        <section id="conduct-ethics" className="scroll-mt-20 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#002147] text-xs font-bold text-white">08</span>
            <h2 className="text-xl font-bold text-slate-900">Code of Conduct &amp; Institutional Governance</h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              All participants must adhere to the <strong>IEEE Code of Ethics</strong> and campus discipline policies of Vellore Institute of Technology. VIT Vellore is a non-smoking, drug-free, and alcohol-free campus.
            </p>
            <p>
              These Terms and Conditions are governed by the laws of India, subject to the exclusive jurisdiction of the competent courts in <strong>Vellore, Tamil Nadu, India</strong>.
            </p>
          </div>
        </section>

        {/* Contact Footer Box */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-[#002147] p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-lg font-bold">Questions Regarding Event Regulations?</h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl">
              Contact the organizing secretariat at the School of Computer Science Engineering and Information Systems (SCORE), VIT Vellore.
            </p>
            <div className="pt-2 text-xs font-mono text-brand-accent">
              icetiteconference@vit.ac.in · Vellore Institute of Technology
            </div>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 px-4 py-2.5 text-xs font-bold text-white transition-all"
            >
              Privacy Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
