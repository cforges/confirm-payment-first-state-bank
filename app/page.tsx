'use client'

import { useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Check, CircleAlert, Copy, ShieldCheck } from 'lucide-react'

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
  const [showVerification, setShowVerification] = useState(false)
  const [copied, setCopied] = useState(false)
  const [transactionReference, setTransactionReference] = useState('Generating demo reference…')

  useEffect(() => {
    setTransactionReference(`DEMO-${crypto.randomUUID().slice(0, 13).toUpperCase()}`)
  }, [])

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(transactionReference)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="payment-page">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Payment notification">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Payment notice</span>
        </a>
        <div className="secure-label"><ShieldCheck size={15} strokeWidth={1.8} /> Private &amp; secure</div>
      </header>

      <div className="content-shell" id="top">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span className="eyebrow-dot" /> PAYMENT NOTIFICATION</div>
          <h1 id="page-title">You&apos;ve received a<br className="desktop-break" /> payment notification</h1>
          <p className="intro-copy">A payment has been reported to you. Review the details below, then confirm directly with your bank or payment provider.</p>
        </section>

        <section className="receipt-card" aria-label="Payment summary">
          <div className="receipt-topline">
            <span className="receipt-kicker">PAYMENT SUMMARY</span>
            <span className="status-pill"><span className="status-dot" /> Awaiting confirmation</span>
          </div>
          <div className="amount-block">
            <span className="amount-label">Amount reported</span>
            <div className="amount">$5,000<span className="amount-cents">.00</span><span className="currency">USD</span></div>
          </div>
          <div className="people-grid">
            <Person initials="BJ" name="Bryan James" label="FROM" tone="blue" />
            <div className="transfer-arrow" aria-hidden="true"><ArrowRight size={17} /></div>
            <Person initials="CG" name="Caitlin Gilbert" label="TO" tone="sand" />
          </div>
          <div className="receipt-footer"><span><CircleAlert size={15} /> Reported transfer · not yet confirmed</span><span>USD · US Dollar</span></div>
        </section>

        <section className="details-card" aria-labelledby="details-title">
          <div className="details-heading">
            <div>
              <span className="section-eyebrow">REFERENCE INFORMATION</span>
              <h2 id="details-title">Transaction details</h2>
            </div>
            <div className="detail-icon" aria-hidden="true"><ArrowDownLeft size={19} /></div>
          </div>
          <dl className="detail-list">
            <div className="detail-row"><dt>Reference number</dt><dd className="reference-value">{transactionReference}<button className="copy-button" onClick={copyReference} aria-label={copied ? 'Reference copied' : 'Copy reference'}>{copied ? <Check size={15} /> : <Copy size={15} />}</button></dd></div>
            <div className="detail-row"><dt>Date reported</dt><dd>November 29, 2026</dd></div>
            <div className="detail-row"><dt>Amount</dt><dd>$5,000.00 USD</dd></div>
            <div className="detail-row"><dt>Sender</dt><dd>Bryan James</dd></div>
            <div className="detail-row"><dt>Recipient</dt><dd>Caitlin Gilbert</dd></div>
          </dl>
          <button className="review-button" onClick={() => setShowVerification((visible) => !visible)} aria-expanded={showVerification} aria-controls="verification-panel">
            {showVerification ? 'Hide verification guide' : 'Review Payment Details'} <ArrowUpRight size={17} />
          </button>
          <p className="button-caption">No sign-in or financial information is needed.</p>
        </section>

        {showVerification && (
          <section className="verification-card" id="verification-panel" aria-labelledby="verification-title">
            <div className="verification-title-row"><div className="verify-icon"><ShieldCheck size={19} /></div><div><span className="section-eyebrow">YOUR NEXT STEP</span><h2 id="verification-title">Verify it independently</h2></div></div>
            <p className="verification-lead">Use a channel you already trust—not a link or contact details from a payment message.</p>
            <ol className="steps-list">
              <li><span className="step-number">01</span><span>Open your bank or payment provider&apos;s official app or website directly.</span></li>
              <li><span className="step-number">02</span><span>Check your own account activity for a <strong>cleared, available</strong> $5,000.00 USD deposit.</span></li>
              <li><span className="step-number">03</span><span>If it is not visible, contact your provider using the number on your card or its official website.</span></li>
            </ol>
            <div className="safety-note"><CircleAlert size={17} /><p>Never pay a fee, share a password or one-time code, or send money back based only on a notification.</p></div>
          </section>
        )}

        <aside className="funds-notice"><span className="notice-mark"><CircleAlert size={17} /></span><p><strong>This notification is not proof of payment.</strong> The information shown here is illustrative and does not confirm that funds were sent, received, or cleared. Only your own bank or payment provider can confirm available funds.</p></aside>
      </div>

      <footer className="page-footer"><span>Payment notification · Demonstration</span><span>Never share your banking credentials with anyone.</span></footer>
    </main>
  )
}
