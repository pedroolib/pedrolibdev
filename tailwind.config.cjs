/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  // hover: utilities apply only on devices that can hover, so taps never leave a stuck hover state.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      // Point at the CSS variables in styles.css, so every variant (hover:, focus:) follows the theme.
      colors: {
        ink: 'var(--ink)',
        paper: 'var(--paper)',
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        dim: 'var(--dim)',
        line: 'var(--line)',
      },
      fontFamily: {
        mono: ['Monocraft', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      // One rem scale, so the reader's browser font size still applies. Comments give the size at 16px.
      fontSize: {
        micro: ['0.75rem', '1.5'], // 12px
        caption: '0.8125rem', // 13px
        meta: '0.875rem', // 14px
        'body-sm': '0.9375rem', // 15px
        body: '1rem', // 16px
        lead: '1.0625rem', // 17px
        'title-sm': '1.125rem', // 18px
        title: '1.25rem', // 20px
        'title-lg': '1.375rem', // 22px
        heading: '1.5rem', // 24px
        'heading-lg': '1.625rem', // 26px
        display: '1.75rem', // 28px
        'display-lg': '2rem', // 32px
      },
    },
  },
  plugins: [],
};
