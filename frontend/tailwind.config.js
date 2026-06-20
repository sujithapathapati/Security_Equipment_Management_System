export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hpcl: {
          blue: '#0b4ea2',
          navy: '#073763',
          light: '#e7f0ff',
          orange: '#f58220',
          amber: '#ffb547'
        }
      },
      boxShadow: {
        panel: '0 12px 40px rgba(15, 23, 42, 0.08)'
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
