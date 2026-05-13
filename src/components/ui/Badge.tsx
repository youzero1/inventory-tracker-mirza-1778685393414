import { cn } from '@/lib/utils';
import styles from './Badge.module.css';

type BadgeVariant = 'gold' | 'success' | 'error' | 'neutral' | 'category';

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export default function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[variant], className)}>
      {children}
    </span>
  );
}
