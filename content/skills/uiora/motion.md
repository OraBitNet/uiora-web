# Motion rules

Motion explains a change; it is never decoration.

## Tokens

- CSS durations come from `--duration-*` and easing from `--ease-*`. Never write
  `0.3s ease` or other magic numbers.
- The button family uses `motion` with the shared `motionTokens` from
  `@/components/uiora/lib/motion-tokens`. Do not invent durations or springs.
- Other components use CSS transitions / animations driven by the same tokens.

## Choice

- Small state changes (color, border, opacity) -> short, subtle transition.
- Position or size changes -> a spring preset from `motionTokens`.
- Entrances / exits -> fade plus at most a small translate; avoid big slides in
  dense UI.
- No layout jitter; no infinite decorative loops (loading indicators are the only
  exception).

## Reduced motion (required)

Every animation must have a `@media (prefers-reduced-motion: reduce)` branch that:

- removes position, scale, and looping motion,
- keeps only a short fade or instant change,
- leaves the interface fully usable.

When using `motion`, gate spring and transform props behind the user's
prefers-reduced-motion setting rather than shipping unconditional motion.

## Do not

- Add a second animation library.
- Animate on every render or on scroll without a guard.
- Use motion to hide a missing loading or error state.
