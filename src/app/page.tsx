import type { Metadata } from 'next';
import Link from 'next/link';
import PlayerMomentSection from '@/components/PlayerMomentSection';
import Icon from '@/components/builder/emblem/Icon';
import HeroStage from '@/components/marketing/HeroStage';
import JsonLd from '@/components/marketing/JsonLd';
import { CHRISTMAS_ORDER_BY, PAGE_DESCRIPTIONS, pageOpenGraph, PRICES } from '@/lib/marketing/site';
import { organizationJsonLd, personalisedCardProductJsonLd } from '@/lib/marketing/structured-data';

// Homepage layout follows the shorter Canadian page (buy action and price
// directly under the headline, card designs shown inside the hero, then
// pricing, then trust); copy targets the UK DataForSEO research.
// The long story sections live on /how-it-works, the full FAQ (and its
// FAQPage structured data) on /faq, the design gallery on the gift page.
export const metadata: Metadata = {
  title: 'Personalised Football Cards with a Digital Profile | Emblem',
  description: PAGE_DESCRIPTIONS.home,
  alternates: { canonical: '/' },
  openGraph: pageOpenGraph({
    title: 'Personalised football cards that come to life with a tap | Emblem',
    description: 'Their photo on a premium printed card, with a chip that opens a private player profile. Printed in the UK.',
    url: '/',
  }),
};

const tiers = [
  {
    name: 'Single card',
    who: 'One card, one player. The perfect gift.',
    price: PRICES.single,
    points: ['Premium printed football card', 'Built-in NFC chip', 'Private digital player profile', 'No subscription'],
    cta: 'Build one card',
    href: '/builder?mode=single',
    featured: true,
  },
  {
    name: 'Multi-card set',
    who: 'Two to nine cards in one order.',
    price: `From ${PRICES.multi}`,
    priceSuffix: 'per card',
    points: ['Everything in a single card', 'One order for several players', 'Buying the cards does not make you each child’s guardian: each profile is linked with that child’s family'],
    cta: 'Build a set',
    href: '/builder?mode=set',
  },
  {
    name: 'Full squad',
    badge: 'Best for clubs',
    who: 'Ten or more cards in one order.',
    price: `From ${PRICES.squad}`,
    priceSuffix: 'per card',
    points: ['Club badge and colours on every card', 'Bulk photo upload and squad approval', 'Coach OS access', 'Free coach card included'],
    cta: 'Build your squad',
    href: '/builder?mode=squad',
  },
];

const steps = [
  { title: 'Design it.', caption: 'Their photo, name and number' },
  { title: 'Print it.', caption: 'Premium card with a chip inside' },
  { title: 'Tap it.', caption: 'Their profile opens. No app' },
];

const trustItems = [
  { title: 'Private by default', body: 'Every player profile is private by default.' },
  { title: 'Guardian controlled', body: 'Parents and guardians decide what’s added, who sees it and when it’s deleted.' },
  { title: 'Approved before printing', body: 'Not the parent? Their parent or guardian approves the card first.' },
  { title: 'Secure checkout', body: 'Shopify’s secure checkout, with free UK delivery.' },
];

export default function Home() {
  return (
    <main className="emh-page">
      <JsonLd data={[organizationJsonLd(), personalisedCardProductJsonLd()]} />

      <section id="top" className="emh-hero-section">
        <div className="emh-glow" aria-hidden="true" />
        {/* Copy left and the card-and-phone showcase right on desktop; on
            phones the blocks stack as intro → showcase → actions (DOM order). */}
        <div className="emh-hero emh-home-hero">
          <div className="emh-home-hero-intro">
            <p className="emh-eyebrow">Personalised football cards</p>
            <h1>
              Their own football card.
              <br />
              Their season brought to life.
            </h1>
            <p className="emh-home-hero-desc">
              Make your own football card from their photo, name and number. Tap it with a phone and their private profile opens: goals, photos and awards, all season.
            </p>
          </div>

          <div className="emh-home-hero-visual">
            <HeroStage />
          </div>

          <div className="emh-home-hero-actions">
            <Link className="emh-btn emh-btn-primary emh-home-hero-cta" href="/builder?mode=single" data-track="hero_build">
              Make their card
              <span aria-hidden="true" className="emh-hero-cta-icon">
                <Icon name="chevR" size={18} />
              </span>
            </Link>
            <p className="emh-home-hero-price">{PRICES.single} · See the finished card before you pay</p>
            <p className="emh-home-hero-delivery">
              Free UK delivery.{CHRISTMAS_ORDER_BY && <> Order by {CHRISTMAS_ORDER_BY} for Christmas.</>}
            </p>
            <Link className="emh-hero-demo emh-home-hero-demo" href="/os/demo" data-track="hero_try_app">
              See a player’s season
              <Icon name="chevR" size={14} />
            </Link>
          </div>

          <div className="emh-hero-footer">
            <ol className="emh-hero-steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <b>{step.title}</b>
                  <span>{step.caption}</span>
                </li>
              ))}
            </ol>
            <div className="emh-hero-proof">
              <div className="emh-hero-proof-item">
                <img className="emh-hero-proof-icon" src="/assets/hero-proof/premium-stock.svg" width={44} height={44} alt="" aria-hidden="true" />
                Premium trading card
              </div>
              <div className="emh-hero-proof-item">
                <img className="emh-hero-proof-icon" src="/assets/hero-proof/private-by-default.svg" width={44} height={44} alt="" aria-hidden="true" />
                Private by default
              </div>
              <div className="emh-hero-proof-item">
                <img className="emh-hero-proof-icon" src="/assets/hero-proof/printed-in-uk.svg" width={44} height={44} alt="" aria-hidden="true" />
                Printed in the UK
              </div>
            </div>
          </div>
        </div>
      </section>

      <PlayerMomentSection ctaTrack="home_moment_build" />

      <section id="trust" className="emh-section emh-trust" aria-labelledby="emh-trust-heading">
        <p className="emh-eyebrow">Trust and safeguarding</p>
        <h2 id="emh-trust-heading">Built around young players’ privacy.</h2>
        <div className="emh-trust-grid">
          {trustItems.map((item) => (
            <div key={item.title} className="emh-trust-item">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
        <Link className="emh-text-link" href="/trust-and-safeguarding" data-track="trust_more">
          How we protect players <Icon name="chevR" size={14} />
        </Link>
      </section>
      <section id="pricing" className="emh-section emh-pricing">
        <p className="emh-eyebrow">Pricing</p>
        <h2>Choose how you want to collect.</h2>
        <p>One custom football card, a set for brothers and sisters, or the whole squad. Design every card in our football card maker.</p>
        <div className="emh-tier-grid">
          {tiers.map((tier) => (
            <article key={tier.name} className={tier.featured ? 'emh-tier-featured' : ''}>
              {tier.badge && <span className="emh-tier-flag">{tier.badge}</span>}
              <h3>{tier.name}</h3>
              <p>{tier.who}</p>
              <strong>
                {tier.price}
                {tier.priceSuffix && <span> {tier.priceSuffix}</span>}
              </strong>
              <ul>
                {tier.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link href={tier.href} data-track={`pricing_${tier.href.split('=')[1]}`}>
                {tier.cta}
                <Icon name="chevR" size={16} />
              </Link>
            </article>
          ))}
        </div>
        <div className="emh-pricing-note">
          <p className="emh-pricing-reassurance">Digital profile access included. No annual subscription.</p>
          <p className="emh-pricing-delivery">Free UK delivery on every order.</p>
        </div>
      </section>

      <section className="emh-final-cta" aria-labelledby="emh-closing-heading">
        <h2 id="emh-closing-heading">Their name. Their number. Their season.</h2>
        <p>A card they can hold, and a private profile that keeps every moment from this season.</p>
        <div className="emh-actions">
          <Link className="emh-btn emh-btn-primary" href="/builder?mode=single" data-track="home_final_build">
            Make their card <Icon name="chevR" size={16} />
          </Link>
        </div>
        <p className="emh-final-note">
          {PRICES.single} · Free UK delivery{CHRISTMAS_ORDER_BY && <> · Order by {CHRISTMAS_ORDER_BY} for Christmas</>}
        </p>
      </section>
    </main>
  );
}
