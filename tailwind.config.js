/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', ...defaultTheme.fontFamily.serif],
        heading: ['Lora', 'Georgia', ...defaultTheme.fontFamily.serif],
        sans: ['Open Sans', 'Lato', ...defaultTheme.fontFamily.sans],
      },
			colors: {
        pottery: {
          amber: {
            light: 'var(--pottery-amber-light)',
            DEFAULT: 'var(--pottery-amber-DEFAULT)',
            dark: 'var(--pottery-amber-dark)',
          },
          stone: {
            light: 'var(--pottery-stone-light)',
            DEFAULT: 'var(--pottery-stone-DEFAULT)',
            dark: 'var(--pottery-stone-dark)',
          },
          terracotta: {
            light: 'var(--pottery-terracotta-light)',
            DEFAULT: 'var(--pottery-terracotta-DEFAULT)',
            dark: 'var(--pottery-terracotta-dark)',
          },
          charcoal: {
            DEFAULT: 'rgb(var(--pottery-charcoal) / <alpha-value>)',
            light: 'rgb(var(--pottery-charcoal-light) / <alpha-value>)',
            lighter: 'rgb(var(--pottery-charcoal-lighter) / <alpha-value>)',
          },
          cream: {
            DEFAULT: 'var(--pottery-cream)',
            light: 'var(--pottery-cream-light)',
            dark: 'var(--pottery-cream-dark)',
          }
        },
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
			},
		},
	},
	plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
};