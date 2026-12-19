// /api/_lib/stripeEnvGuard.mjs
// Files under api/_lib are not deployed as endpoints (leading underscore).
//
// Preview and development deployments must never use a live Stripe key,
// so a preview can't create real charges or real subscriptions.
// Production (VERCEL_ENV === 'production') is unaffected.

export function liveStripeKeyBlocked(stripeKey) {
  const isProduction = process.env.VERCEL_ENV === 'production';
  const isLiveKey = /^(sk|rk)_live_/.test(stripeKey || '');
  return !isProduction && isLiveKey;
}

export function rejectLiveKeyOutsideProduction(res) {
  console.error(
    'Refusing to use a live Stripe key outside production. ' +
      'Set a Stripe test key (sk_test_...) for the Preview environment in Vercel.'
  );
  return res.status(503).json({
    error: 'live_stripe_key_outside_production',
    details: 'Checkout is disabled on this preview until Stripe test keys are configured.',
  });
}
