import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms | Student Affairs Education",
  description: "Terms for Student Affairs Education website, indicative fees and demo checkout.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-mist px-4 py-12 sm:px-6">
      <article className="mx-auto max-w-3xl rounded-3xl bg-white p-6 ring-1 ring-border sm:p-10">
        <Link href="/" className="text-sm font-extrabold text-cobalt underline-offset-4 hover:underline">← Back to home</Link>
        <h1 className="mt-5 font-display text-3xl font-extrabold text-navy sm:text-4xl">Terms</h1>
        <p className="mt-3 text-sm font-semibold text-muted">Student Affairs Education · Basunagar, Madhyamgram, West Bengal 700129</p>
        <div className="mt-8 space-y-6 leading-relaxed text-muted">
          <section>
            <h2 className="font-display text-xl font-extrabold text-navy">Courses &amp; admission</h2>
            <p className="mt-2">Student Affairs Education offers Classes 9–12 coaching for ICSE, ISC and CBSE students, along with NEET, JEE, CLAT, CUET, NDA and NATA preparation. Admission, batch allocation and batch timings are confirmed personally by the centre — completing the website demo checkout or enquiry form does not by itself confirm a seat.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-extrabold text-navy">Indicative fees</h2>
            <p className="mt-2">Fees shown on course cards, in the FAQ and in the demo checkout are indicative preview figures (currently ₹1,000–₹1,500/month depending on course, plus a one-time ₹500 admission fee). The final fee payable is confirmed by the centre before admission and may differ from the preview figure.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-extrabold text-navy">Demo payment preview</h2>
            <p className="mt-2">The PhonePe, Google Pay, UPI and card options in Enroll Now are a demo checkout preview only: no real payment is taken, no transaction is processed with any bank or payment app, nothing is stored, and any “payment successful” screen or reference number is a preview. Never enter a real card number, CVV or UPI PIN on this website. Actual fee payment is arranged directly with the institute after confirmation.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-extrabold text-navy">Results &amp; reviews</h2>
            <p className="mt-2">Student results and Google review highlights shown on this site are presented as shared on the institute&apos;s Google Business Profile (5.0 stars, 119 reviews). Individual results vary with student effort and examination conditions; no rank or score is guaranteed.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-extrabold text-navy">Contact</h2>
            <p className="mt-2">Call or WhatsApp <a className="font-bold text-navy underline decoration-amberx decoration-2 underline-offset-4" href="tel:+916290268157">062902 68157</a>. Institute: Aditi Apartment, Swimming Pool Madhyamgram, near Basunagar, Basunagar, Madhyamgram, Kolkata, West Bengal 700129. Hours: Monday–Saturday, 7:30 AM–9:30 PM; Sunday closed.</p>
          </section>
        </div>
        <p className="mt-10 flex flex-wrap gap-4 border-t border-border pt-6 text-sm font-bold">
          <Link href="/privacy" className="text-cobalt underline-offset-4 hover:underline">Privacy Policy</Link>
          <Link href="/#courses" className="text-cobalt underline-offset-4 hover:underline">Courses</Link>
          <Link href="/checkout" className="text-cobalt underline-offset-4 hover:underline">Demo checkout</Link>
        </p>
      </article>
    </main>
  );
}
