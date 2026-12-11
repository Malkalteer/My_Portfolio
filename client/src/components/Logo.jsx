import { useI18n } from '../i18n/I18nContext.jsx';

// اللوغو يتبدّل تلقائياً حسب الثيم / Logo adapts to theme
export default function Logo({ variant = 'eagle', className = '', size = 32 }) {
  const { theme } = useI18n();
  const color = theme === 'dark' ? 'light' : 'dark';
  return (
    <img
      src={`/${variant}-${color}.png`}
      alt="AL-TEER"
      className={className}
      style={variant === 'eagle' ? { height: size } : { width: size }}
      draggable="false"
    />
  );
}
