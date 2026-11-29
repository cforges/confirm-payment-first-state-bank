'use client'

import { useState } from 'react'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Check, CircleAlert, ShieldCheck } from 'lucide-react'

function Person({ initials, name, label, tone }: { initials: string; name: string; label: string; tone: 'blue' | 'sand' }) {
  return (
    <div className="person-row">
      <div className={`avatar avatar-${tone}`} aria-hidden="true">{initials}</div>
      <div className="person-copy">
        <span className="person-label">{label}</span>
        <span className="person-name">{name}</span>
      </div>
    </div>
  )
}

export default function Page() {
  const [reviewOpen, setReviewOpen] = useState(false)
  const [hasReviewed, setHasReviewed] = useState(false)
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <main className="payment-page">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Payment notification demo">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Payment notice</span>
        </a>
        <div className="demo-label"><ShieldCheck size={15} strokeWidth={1.8} /> DEMO · Illustrative only</div>
      </header>

      <div className="content-shell" id="top">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span className="eyebrow-dot" /> DEMO PAYMENT NOTIFICATION</div>
          <h1 id="page-title">You&apos;ve received a<br className="desktop-break" /> payment notification</h1>
          <p className="intro-copy">This illustrative payment notification is addressed to Caitlin Gilbert. Review the demo details below; no real transfer is represented.</p>
        </section>

        <section className="receipt-card" aria-label="Demo payment summary">
          <div className="receipt-topline">
            <span className="receipt-kicker">DEMO PAYMENT SUMMARY</span>
            <span className="status-pill"><span className="status-dot" /> Unverified</span>
          </div>
          <div className="amount-block">
            <span className="amount-label">Illustrative amount</span>
            <div className="amount">$5,000<span className="amount-cents">.00</span><span className="currency">USD</span></div>
          </div>
          <div className="people-grid">
            <Person initials="BJ" name="Bryan James" label="SENDER" tone="blue" />
            <div className="transfer-arrow" aria-hidden="true"><ArrowRight size={17} /></div>
            <Person initials="CG" name="Caitlin Gilbert" label="RECIPIENT" tone="sand" />
          </div>
          <div className="receipt-footer"><span><CircleAlert size={15} /> Demo only · not independently verified</span><span>USD · US Dollar</span></div>
        </section>

        {!acknowledged ? (
          <>
            {!reviewOpen ? (
              <section className="details-card review-entry-card" aria-label="Review demo payment">
                <span className="section-eyebrow">FOR CAITLIN GILBERT</span>
                <h2 className="entry-title">Review this payment notification</h2>
                <p className="verification-lead">See the illustrative transaction details and acknowledge that you have reviewed this demo.</p>
                <button className="review-button" onClick={() => setReviewOpen(true)} aria-expanded={reviewOpen} aria-controls="payment-review">
                  Review Payment <ArrowUpRight size={17} />
                </button>
                <p className="button-caption">No sign-in or financial information is needed.</p>
              </section>
            ) : (
              <section className="details-card demo-details-card" id="payment-review" aria-labelledby="details-title">
                <div className="details-heading">
                  <div>
                    <span className="section-eyebrow">DEMO · ILLUSTRATIVE DETAILS</span>
                    <h2 id="details-title">Payment summary</h2>
                  </div>
                  <div className="detail-icon" aria-hidden="true"><ArrowDownLeft size={19} /></div>
                </div>
                <dl className="detail-list">
                  <div className="detail-row"><dt>Sender</dt><dd>Bryan James</dd></div>
                  <div className="detail-row"><dt>Recipient</dt><dd>Caitlin Gilbert</dd></div>
                  <div className="detail-row"><dt>Amount</dt><dd>$5,000.00 USD</dd></div>
                  <div className="detail-row"><dt>Transfer ID</dt><dd>#158626384</dd></div>
                  <div className="detail-row"><dt>Bank</dt><dd>Monzo Bank <span className="illustrative-tag">Illustrative</span></dd></div>
                  <div className="detail-row"><dt>Transfer status</dt><dd><span className="unverified-label">Not verified</span></dd></div>
                </dl>
                <label className="review-checkbox-row">
                  <input type="checkbox" checked={hasReviewed} onChange={(event) => setHasReviewed(event.target.checked)} />
                  <span>I have reviewed these illustrative payment details.</span>
                </label>
                <button className="review-button" onClick={() => setAcknowledged(true)} disabled={!hasReviewed}>
                  Confirm Acknowledgement <ArrowUpRight size={17} />
                </button>
                <p className="button-caption">This demo acknowledgement is not a bank confirmation or proof of funds.</p>
              </section>
            )}
          </>
        ) : (
          <section className="details-card acknowledgement-card" aria-labelledby="acknowledgement-title" aria-live="polite">
            <div className="acknowledgement-icon"><Check size={22} strokeWidth={2.4} /></div>
            <span className="section-eyebrow">DEMO ACKNOWLEDGEMENT · RECORDED IN THIS PAGE</span>
            <h2 id="acknowledgement-title" className="acknowledgement-title">Thank You, Caitlin Gilbert</h2>
            <p className="acknowledgement-copy">Your acknowledgement of this payment notification has been recorded successfully.</p>
            <dl className="acknowledgement-summary">
              <div><dt>Amount</dt><dd>$5,000.00</dd></div>
              <div><dt>Sender</dt><dd>Bryan James</dd></div>
              <div><dt>Reference</dt><dd>#158626384</dd></div>
              <div><dt>Acknowledgement</dt><dd><span className="recorded-label">Recorded · Demo</span></dd></div>
              <div><dt>Transfer status</dt><dd>Not independently verified</dd></div>
            </dl>
            <div className="safety-note"><CircleAlert size={17} /><p>This interaction is a demo only. No transfer was confirmed, and no funds are represented as received.</p></div>
          </section>
        )}

        <aside className="funds-notice"><span className="notice-mark"><CircleAlert size={17} /></span><p><strong>Demo only — not proof of payment.</strong> The displayed information is illustrative. The acknowledgement is held only in this page&apos;s React state and does not verify a transfer or confirm cleared funds.</p></aside>
      </div>

      <footer className="page-footer"><span>Payment notification · DEMO</span><span>Never share banking credentials or one-time codes.</span></footer>
    </main>
  )
}
