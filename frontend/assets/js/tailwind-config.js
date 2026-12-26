tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#0B2A4A',
        'on-primary': '#FFFFFF',
        'primary-container': '#EAF1FF',
        'on-primary-container': '#0B2A4A',
        'primary-20': '#153152',
        'primary-30': '#2D486A',
        'primary-80': '#AEC8F0',
        'primary-90': '#D3E4FF',
        accent: '#F28C28',
        'on-accent': '#0B2A4A',
        'accent-container': '#FFEDE3',
        'on-accent-container': '#4D2600',
        'accent-text': '#914D00',
        surface: '#F7F9FC',
        'on-surface': '#1F2937',
        'on-surface-variant': '#43474E',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#EEF0F9',
        'surface-container': '#E0E2EB',
        outline: '#74777F',
        'outline-variant': '#C4C6CF',
        error: '#BA1A1A',
        'on-error': '#FFFFFF'
      },
      fontFamily: {
        body: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        headline: ['Plus Jakarta Sans', 'sans-serif'],
        title: ['Plus Jakarta Sans', 'sans-serif'],
        label: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['Red Hat Mono', 'monospace']
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.75px', fontWeight: '800' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.25px', fontWeight: '600' }],
        'mono-sm': ['13px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '500' }]
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '12px',
        md: '12px',
        lg: '16px',
        full: '9999px'
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '64px',
        'page-margin': '24px'
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms'
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)'
      },
      boxShadow: {
        sm: '0 1px 2px rgba(11, 42, 74, 0.06), 0 1px 3px rgba(11, 42, 74, 0.08)',
        md: '0 4px 10px rgba(11, 42, 74, 0.08), 0 2px 4px rgba(11, 42, 74, 0.06)'
      }
    }
  }
}
