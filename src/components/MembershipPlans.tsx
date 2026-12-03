import { useState } from 'react';
import { Check, CheckCircle2, X } from 'lucide-react';
import { MEMBERSHIP_PLANS, MembershipPlan } from '../data/gymData';

export function MembershipPlans() {
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [memberName, setMemberName] = useState('');
  const [memberPhone, setMemberPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedPlan, setSubmittedPlan] = useState<MembershipPlan | null>(null);

  const openJoinModal = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setSubmittedPlan(null);
    setFormError('');
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = memberPhone.replace(/\D/g, '');
    if (memberName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    setSubmittedPlan(selectedPlan);
    setMemberName('');
    setMemberPhone('');
  };

  return (
    <section id="plans" className="border-b border-white/10 bg-[#0E0E12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Transparent Pricing</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Membership Plans
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Straightforward access with zero hidden registration charges. Upgrade or pause anytime at the front desk.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between border p-8 ${
                plan.popular
                  ? 'border-[#EF233C] bg-[#161216]'
                  : 'border-white/10 bg-[#121216]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-3xl font-bold tracking-tight text-white uppercase">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="text-xs font-semibold tracking-wider text-[#EF233C] uppercase">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-2 border-b border-white/10 pb-6">
                  <span className="font-display text-5xl font-extrabold text-white tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-zinc-400">/ {plan.period}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                  {plan.summary}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {plan.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm text-zinc-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 text-[#EF233C] shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openJoinModal(plan)}
                className={`mt-8 w-full py-3.5 text-center text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  plan.popular
                    ? 'bg-[#EF233C] text-white hover:bg-[#FF334B]'
                    : 'border border-white/20 bg-[#09090B] text-white hover:border-[#EF233C] hover:text-[#EF233C]'
                }`}
              >
                Join {plan.name}
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Membership Enrollment Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-md border border-white/15 bg-[#121216] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#EF233C] tabular-nums">
                  {selectedPlan.name} Plan · {selectedPlan.price}
                </p>
                <h3
                  id="join-modal-title"
                  className="mt-1 font-display text-3xl font-extrabold text-white uppercase"
                >
                  Reserve Your Membership
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close membership dialog"
                onClick={() => setSelectedPlan(null)}
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-zinc-300 hover:border-[#EF233C] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedPlan ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 border border-white/10 bg-[#09090B] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#EF233C] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Membership Hold Confirmed ({submittedPlan.name} — {submittedPlan.price})
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">
                      Our Udang, Howrah front desk will message you shortly to complete your biometric floor pass activation.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(null)}
                  className="w-full bg-[#EF233C] py-3 text-sm font-semibold text-white hover:bg-[#FF334B] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label htmlFor="join-name" className="block text-sm font-medium text-zinc-300">
                    Full Name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="e.g. Siddharth Rao"
                    className="mt-1.5 w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="join-phone" className="block text-sm font-medium text-zinc-300">
                    Mobile Number
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                    placeholder="e.g. 98450 12345"
                    className="mt-1.5 w-full border border-white/15 bg-[#09090B] px-4 py-3 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-[#EF233C]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#EF233C] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF334B] cursor-pointer"
                >
                  Lock In {selectedPlan.price} Plan
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
