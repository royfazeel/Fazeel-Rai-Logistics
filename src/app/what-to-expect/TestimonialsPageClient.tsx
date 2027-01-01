'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText, Phone, Search, ShieldCheck, Truck } from 'lucide-react';
import { carrierQuestions } from '@/lib/carrier-terms';
import { BUSINESS, REVIEW_PROFILES } from '@/lib/constants';
import { DISPATCH_FEE_EFFECTIVE_SENTENCE, getDispatchRateLabel } from '@/lib/dispatch-pricing';
import { track } from '@/lib/track';

const steps = [
  { icon: Search, title: 'Where we find freight', text: carrierQuestions.boards.answer },
  { icon: ShieldCheck, title: 'How we check brokers', text: carrierQuestions.brokers.answer },
  {
    icon: Truck,
    title: 'Who approves the load',
    text: 'You approve each load before we book it under your MC authority. A dedicated dispatcher negotiates the rate and coordinates the paperwork. Active carriers have 24/7 live dispatch support.',
  },
  {
    icon: FileText,
    title: 'Who receives the payment',
    text: 'The broker pays you or your factoring company directly. Rai Dispatch never collects your freight payment. You pay us separately under your dispatch agreement.',
  },
];

export default function TestimonialsPageClient() {
  return <>
    <section className="bg-navy-950 text-white py-16 sm:py-20">
      <div className="container-custom">
        <p className="eyebrow">For owner-operators and small fleets</p>
        <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl leading-tight mb-5 max-w-3xl">What to expect from Rai Dispatch</h1>
        <p id="answer-block" className="text-white/80 text-lg max-w-3xl">
          {BUSINESS.parentCompany} operates Rai Dispatch for carriers across the lower 48 states. We offer free setup
          and a dedicated dispatcher. You choose the loads, and we book only with your approval.
        </p>
        <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold underline-offset-4">
          <a href="#billing" className="underline">Check your billing terms</a>
          <a href="#reviews" className="underline">Find our public review profiles</a>
        </div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="section-heading mb-8">From load search to payment</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {steps.map(({ title, text, icon: Icon }) => <article key={title} className="card p-7">
            <Icon className="w-7 h-7 text-primary-600 mb-4" aria-hidden="true" />
            <h3 className="font-display text-3xl font-bold text-navy-950 mb-3">{title}</h3>
            <p className="text-surface-700 leading-relaxed">{text}</p>
          </article>)}
        </div>
        <p className="mt-6 text-surface-700">Freight availability, rates and weekly revenue vary. Ask about your lanes, authority and equipment before you start.</p>
        <Link href="/resources/how-to-choose-a-truck-dispatcher" className="inline-flex items-center gap-2 mt-3 text-primary-700 font-semibold underline underline-offset-4">
          Compare dispatch services<ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>

    <section id="billing" className="scroll-mt-28 section-padding bg-surface-50">
      <div className="container-custom grid lg:grid-cols-2 gap-10">
        <div>
          <p className="eyebrow">Your dispatch agreement</p>
          <h2 className="section-heading mb-4">What will I pay?</h2>
          <p className="text-lg text-navy-950">
            We charge <strong>{getDispatchRateLabel('box-truck')} for box trucks</strong> and <strong>{getDispatchRateLabel('dry-van')} for dry vans</strong> on gross revenue from loads we book.
            There are no setup fees or fixed weekly or monthly charges.
          </p>
          <p className="mt-3 text-sm text-surface-700">{DISPATCH_FEE_EFFECTIVE_SENTENCE}</p>
          <Link href="/pricing#fee-calculator" className="mt-5 inline-flex gap-2 items-center text-primary-700 font-semibold underline underline-offset-4">
            Calculate your dispatch fee<ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="space-y-6">
          {[carrierQuestions.billing, carrierQuestions.cancellations].map(item => <div key={item.question}>
            <h3 className="font-display font-bold text-2xl text-navy-950 mb-2">{item.question}</h3>
            <p className="leading-relaxed text-surface-700">{item.answer}</p>
          </div>)}
        </div>
      </div>
    </section>

    <section id="reviews" className="scroll-mt-28 section-padding bg-white" aria-labelledby="reviews-heading">
      <div className="container-custom">
        <p className="eyebrow">U.S. dispatch service</p>
        <h2 id="reviews-heading" className="section-heading mb-4">Carrier reviews and feedback</h2>
        <p className="max-w-3xl text-surface-700 leading-relaxed">
          Look for <strong>raidispatch.com</strong> on each profile. Rai Dispatch Training in Ontario, Canada is a separate business.
          Our profiles are for carriers who have dealt with our U.S. dispatch team.
        </p>
        <p className="mt-3 max-w-3xl text-surface-700 leading-relaxed">
          You can check either platform for reviews or share your own experience, positive or negative.
          Please leave out load numbers, broker documents and personal contact details.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          {REVIEW_PROFILES.map(profile => <a key={profile.url} href={profile.url}
            className="inline-flex min-h-12 items-center gap-3 rounded-lg border border-surface-300 px-5 py-3 font-semibold text-navy-950 hover:border-primary-600 hover:text-primary-700">
            Rai Dispatch on {profile.name}<ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>)}
        </div>
      </div>
    </section>

    <section className="section-padding bg-navy-950 text-white">
      <div className="container-custom text-center">
        <h2 className="font-display text-4xl font-bold mb-5">Talk through your dispatch agreement.</h2>
        <a href={BUSINESS.phoneHref} onClick={() => track('call_click', { location: 'carrier_experience_cta' })} className="btn-primary">
          <Phone className="w-5 h-5" aria-hidden="true" />{BUSINESS.phone}
        </a>
      </div>
    </section>
  </>;
}
