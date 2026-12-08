import React from 'react';
import { motion } from 'framer-motion';
import './Pricing.css';

const PLANS = [
  {
    id: 'free',
    label: 'STUDENT',
    price: 'INR 0',
    period: '/ month',
    badge: 'FREE WITH STUDENT VERIFICATION',
    features: [
      'Up to 3 relevant job recommendations each week',
      'Job-search setup',
      'Email support',
    ],
    buttonText: 'Get started free',
    cardClass: 'pricing-card--free',
    buttonClass: 'btn-dark',
  },
  {
    id: 'starter',
    label: 'Starter',
    price: 'INR 299',
    period: '/ month',
    badge: 'INTRO OFFER INR 1,099 / 3 MONTHS',
    features: [
      'Relevant job recommendations',
      'Up to 6 recommendations each week',
      '1 tailored CV each week, when required details are provided',
      'Job-search setup',
      'Email support and monthly reminders',
    ],
    buttonText: 'Get started',
    cardClass: 'pricing-card--light',
    buttonClass: 'btn-dark',
  },
  {
    id: 'growth',
    label: 'Growth',
    price: 'INR 699',
    period: '/ month',
    badge: 'INTRO OFFER INR 2,499 / 3 MONTHS',
    everythingPrefix: 'Everything in Starter, plus:',
    features: [
      'Up to 10 recommendations each week',
      'Tailored CV support within agreed limits',
      '1 tailored cover letter in the initial package',
      'Resume review',
      'Skill gap',
      'WhatsApp and reminder',
    ],
    buttonText: 'Get started',
    cardClass: 'pricing-card--dark',
    buttonClass: 'btn-lime',
    dark: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 },
  }),
};

function BulletList({ items, dark }) {
  return (
    <ul className={`pricing-bullets${dark ? ' pricing-bullets--dark' : ''}`} aria-label="Plan features">
      {items.map((item, idx) => (
        <li key={`${item}-${idx}`} className="pricing-bullet">
          <span className="pricing-bullet__dot" aria-hidden="true"></span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="pricing-section" aria-labelledby="pricing-heading">
      <div className="container">
        {/* Header */}
        <div className="pricing-header">
          <span className="eyebrow pricing-eyebrow">Plans &amp; Pricing</span>
          <h2 id="pricing-heading" className="section-heading pricing-heading">
            Choose the support that fits
          </h2>
          <p className="pricing-subtext">
            Introductory three-month packages. Minimum commitment: three months.
          </p>
        </div>

        {/* Cards */}
        <div className="pricing-grid">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              className={`pricing-card ${plan.cardClass}`}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
            >
              <span className={`pricing-label${plan.dark ? ' pricing-label--lime' : ''}`}>
                {plan.label}
              </span>
              <div className="pricing-price">
                <span className="pricing-amount">{plan.price}</span>
                <span className={`pricing-period${plan.dark ? ' pricing-period--light' : ''}`}>
                  {plan.period}
                </span>
              </div>
              <span className={`pricing-badge${plan.dark ? ' pricing-badge--outline' : ''}`}>
                {plan.badge}
              </span>

              <div className="pricing-features-wrap">
                {plan.everythingPrefix && (
                  <p className="pricing-everything">{plan.everythingPrefix}</p>
                )}
                <BulletList dark={Boolean(plan.dark)} items={plan.features} />
              </div>

              <a
                href="#contact"
                className={`btn ${plan.buttonClass} pricing-cta`}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {plan.buttonText}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="pricing-disclaimer">
          Recommendations depend on profile fit and available openings. No interviews or employment are guaranteed.
        </p>
      </div>
    </section>
  );
}
