import type { Config } from 'tailwindcss';

const config: Config = {
	content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
	theme: {
		extend: {
			keyframes: {
				pulseSlow: {
					'0%, 100%': { opacity: 1 },
					'50%': { opacity: 0.4 }
				}
			},
			animation: {
				pulseSlow: 'pulseSlow 2s ease-in-out infinite'
			}
		}
	},
	plugins: []
};

export default config;


