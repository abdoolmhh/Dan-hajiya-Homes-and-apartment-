import type { Config } from "tailwindcss";
const { fontFamily } = require("tailwindcss/defaultTheme")

export default {
    darkMode: ["class"], // Keep dark mode enabled if needed
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
        fontFamily: {
            sans: ["var(--font-roboto)", ...fontFamily.sans], // Add Roboto
        },
  		colors: {
  			background: 'hsl(var(--background))', // White
  			foreground: 'hsl(var(--foreground))', // Dark Blue/Black
  			card: {
  				DEFAULT: 'hsl(var(--card))', // White
  				foreground: 'hsl(var(--card-foreground))' // Dark Blue/Black
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))', // White
  				foreground: 'hsl(var(--popover-foreground))' // Dark Blue/Black
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))', // Blue
  				foreground: 'hsl(var(--primary-foreground))' // White
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))', // Light Grayish Blue
  				foreground: 'hsl(var(--secondary-foreground))' // Dark Blue/Black
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))', // Light Grayish Blue
  				foreground: 'hsl(var(--muted-foreground))' // Slate Gray
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))', // Very Light Gray
  				foreground: 'hsl(var(--accent-foreground))' // Dark Blue/Black
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))', // Red
  				foreground: 'hsl(var(--destructive-foreground))' // White
  			},
  			border: 'hsl(var(--border))', // Light Gray
  			input: 'hsl(var(--input))', // Light Gray
  			ring: 'hsl(var(--ring))', // Blue
  			chart: { // Blue Palette
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: { // Light Theme Sidebar
  				DEFAULT: 'hsl(var(--sidebar-background))', // Very Light Gray/Blue
  				foreground: 'hsl(var(--sidebar-foreground))', // Dark Blue
  				primary: 'hsl(var(--sidebar-primary))', // Blue
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))', // White
  				accent: 'hsl(var(--sidebar-accent))', // Slightly darker hover
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))', // Dark Blue
  				border: 'hsl(var(--sidebar-border))', // Slightly darker border
  				ring: 'hsl(var(--sidebar-ring))' // Blue
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [
      require("tailwindcss-animate"),
      require('@tailwindcss/typography')
    ],
} satisfies Config;
