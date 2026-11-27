// components/PricingSection.tsx
'use client';

import { ArrowRight, Check, Coffee, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePaymentCheckout } from '@/hooks/use-payment';
import { useRouter } from 'next/dist/client/components/navigation';
import { useUser } from '@/providers/user.provider';

interface PricingPlan {
  id: 'standard' | 'vault_3_5' | 'vault_5_10';
  name: string;
  price: string;
  frequency: string;
  description: string;
  badge: string | null;
  features: string[];
  buttonText: string;
  buttonHref: string;
  isPrimary: boolean;
  isCheckout: boolean;
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'standard',
    name: 'Standard Capsule',
    price: '$0',
    frequency: 'Free forever',
    description:
      'Perfect for sending encrypted thoughts and near-future reflections.',
    badge: null,
    features: [
      'Schedule delivery up to 2 years ahead',
      'Client-side AES-GCM-256 Zero-Knowledge encryption',
      '1 file of each format (Image, Audio, Video, Doc)',
      'Deliver to future self or loved ones',
      'Complete data privacy',
    ],
    buttonText: 'Write a Letter',
    buttonHref: '/',
    isPrimary: false,
    isCheckout: false,
  },
  {
    id: 'vault_3_5',
    name: 'Vault Pass (3–5 Years)',
    price: '$12',
    frequency: 'One-time payment',
    description:
      'Lock away mid-term milestones and life chapters up to 3–5 years ahead.',
    badge: 'Extended Vault',
    features: [
      'Extended scheduling: 3 to 5 years ahead',
      'Full media unlocked (5 Images, 3 Audios, 2 Videos, 5 Files)',
      'Automated scheduler infrastructure maintenance',
      'Immutable cryptographic time-lock guarantee',
      'No recurring annual charges or subscriptions',
    ],
    buttonText: 'Unlock 3–5 Yr Pass',
    buttonHref: '',
    isPrimary: true,
    isCheckout: true,
  },
  {
    id: 'vault_5_10',
    name: 'Long-Term Vault Pass (5–10 Years)',
    price: '$24',
    frequency: 'One-time payment',
    description:
      'Preserve deep-future letters and legacies 5 to 10 years into tomorrow.',
    badge: 'Deep Future',
    features: [
      'Long-term scheduling: 5 to 10 years ahead',
      'Full media unlocked (5 Images, 3 Audios, 2 Videos, 5 Files)',
      'Priority automated time-lock delivery checks',
      'Immutable cryptographic time-lock guarantee',
      'No recurring annual charges or subscriptions',
    ],
    buttonText: 'Unlock 5–10 Yr Pass',
    buttonHref: '',
    isPrimary: false,
    isCheckout: true,
  },
];

const PricingSection = () => {
  const { user } = useUser();
  const router = useRouter();
  const { handleBuy, isLoading } = usePaymentCheckout();

  const onCheckout = (planId: PricingPlan['id']) => {
    if (!user) return router.push('/login');
    // handleBuy(planId);
  };

  return (
    <>
      <section className="relative w-full overflow-hidden border-t border-border/60 bg-background px-4 py-16 text-foreground transition-colors duration-300 sm:px-6 sm:py-20 md:px-8 lg:px-12 lg:py-24 dark:bg-[#07080a] dark:text-[#fbf8f3]">
        {/* সিনেমাটিক অ্যাম্বিয়েন্ট গ্লো */}
        <div className="pointer-events-none absolute left-1/2 top-24 size-75 -translate-x-1/2 rounded-full bg-[#991b1b]/5 blur-[120px] dark:bg-red-950/15 sm:h-100 sm:w-100" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center sm:mb-12 lg:mb-14">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#991b1b] dark:text-rose-400 sm:text-[11px] sm:tracking-[0.25em]">
              Transparent Protocols
            </span>

            <h2 className="font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl dark:text-[#fbf8f3]">
              Honest pricing. No subscriptions.
            </h2>

            <p className="mx-auto max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Unseal does not sell your personal data. Our core delivery remains
              free, sustained by one-time long-term vault passes.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3 lg:gap-6">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 sm:p-6 lg:p-7 ${
                  plan.isPrimary
                    ? 'border-[#991b1b]/50 bg-card shadow-xl shadow-[#991b1b]/10 md:scale-[1.02] dark:border-rose-500/40 dark:shadow-[#991b1b]/20'
                    : 'border-border bg-card/60 shadow-sm hover:border-zinc-500/40 dark:bg-white/2.5'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#991b1b] px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-white shadow-md">
                    {plan.isPrimary && <Sparkles className="size-2.5" />}
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-medium text-foreground sm:text-lg">
                      {plan.name}
                    </h3>

                    <p className="mt-1 min-h-9 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="font-serif text-3xl font-bold text-foreground sm:text-4xl dark:text-[#fbf8f3]">
                      {plan.price}
                    </span>

                    <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                      / {plan.frequency}
                    </span>
                  </div>

                  <div className="my-3 h-px bg-border/60" />

                  <ul className="space-y-2.5 text-[11px] text-muted-foreground sm:text-xs">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 leading-relaxed"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-1">
                  {plan.isCheckout ? (
                    <Button
                      onClick={() => onCheckout(plan.id)}
                      disabled={isLoading}
                      className={`group h-10 w-full cursor-pointer text-[10px] font-medium uppercase tracking-wider transition-all sm:text-xs ${
                        plan.isPrimary
                          ? 'bg-[#991b1b] text-white shadow-md shadow-[#991b1b]/30 hover:bg-[#7f1d1d]'
                          : 'border border-border bg-background text-foreground hover:bg-muted'
                      }`}
                    >
                      {isLoading ? 'Redirecting…' : plan.buttonText}
                    </Button>
                  ) : (
                    <a
                      href={plan.buttonHref}
                      target={
                        plan.buttonHref.startsWith('http') ? '_blank' : '_self'
                      }
                      rel={
                        plan.buttonHref.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="block"
                    >
                      <Button
                        className={`h-10 w-full cursor-pointer text-[10px] font-medium uppercase tracking-wider transition-all sm:text-xs ${
                          plan.isPrimary
                            ? 'bg-[#991b1b] text-white shadow-md shadow-[#991b1b]/30 hover:bg-[#7f1d1d]'
                            : 'border border-border bg-background text-foreground hover:bg-muted'
                        }`}
                      >
                        <span className="flex items-center justify-center gap-2">
                          <span>{plan.buttonText}</span>
                          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          
        </div>
      </section>
    </>
  );
};

export default PricingSection;