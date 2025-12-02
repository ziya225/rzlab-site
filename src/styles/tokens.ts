export const colors = {
  primary: '#0F172A',
  accent: '#00BFA6',
  secondary: '#FFB86B',
  light: '#F7F9FB',
  dark: '#050A1F',
}

export const gradients = {
  hero: 'linear-gradient(135deg, #0F172A 0%, #122347 50%, #081126 100%)',
  accent: 'linear-gradient(135deg, #00BFA6 0%, #04D6BD 100%)',
  warm: 'linear-gradient(120deg, #FFB86B 0%, #FF9B4A 100%)',
}

export const typography = {
  fonts: {
    sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: '"Playfair Display", "Times New Roman", serif',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}

export const layout = {
  container: 'max-w-7xl',
  sectionSpacing: {
    base: 'py-16',
    lg: 'py-24',
    xl: 'py-32',
  },
  radii: {
    sm: '0.75rem',
    md: '1.5rem',
    pill: '999px',
  },
}

export const motion = {
  duration: {
    quick: 0.2,
    base: 0.35,
    slow: 0.5,
  },
  easing: {
    easeOut: [0.16, 1, 0.3, 1],
  },
}
