import type { Config } from 'tailwindcss'

// Channels are Display P3, the colour profile of the design file
const token = (name: string) => `color(display-p3 var(--${name}) / <alpha-value>)`

export default <Partial<Config>>{
  theme: {
    extend: {
      fontFamily: {
        main: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['"Exo 2"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['72px', { lineHeight: '80px', fontWeight: '300' }],
        'heading-xl': ['48px', { lineHeight: '56px', fontWeight: '300' }],
        'heading-l': ['32px', { lineHeight: '40px', fontWeight: '400' }],
        'heading-m': ['24px', { lineHeight: '30px', fontWeight: '500' }],
      },
      borderRadius: {
        xs: '4px',
        sm: '12px',
        md: '20px',
        lg: '32px',
      },
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        raised: token('raised'),
        line: token('line'),
        ink: token('ink'),
        muted: token('muted'),
        accent: token('accent'),
        'accent-text': token('accent-text'),
        'accent-soft': token('accent-soft'),
        'on-accent': token('on-accent'),
        success: token('success'),
        warning: token('warning'),
        alert: token('alert'),
        glass: {
          field: 'color(display-p3 var(--glass-field) / 0.08)',
          panel: 'color(display-p3 var(--glass-panel) / 0.72)',
        },
      },
    },
  },
  plugins: [],
}