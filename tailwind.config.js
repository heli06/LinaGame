/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wechat: { green: '#07C160', dark: '#06AD56', pale: '#EDEDED' },
        ink: { 1: '#191919', 2: '#7F7F7F', 3: '#B2B2B2' },
        night: { 1: '#0B1220', 2: '#111827', 3: '#1A2332' },
        danger: '#FA5151',
        gold: '#FFC300',
        sky: '#10AEFF',
      },
      fontFamily: {
        sans: ['PingFang SC', 'HarmonyOS Sans SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        breathe: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-100%)' },
          '10%,90%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-100%)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp .5s ease both',
        popIn: 'popIn .25s ease both',
        breathe: 'breathe 1.8s ease-in-out infinite',
        slideDown: 'slideDown 3.6s ease both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
