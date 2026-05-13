import { cn } from '@/lib/utils';
import styles from './Textarea.module.css';

type TextareaProps = {
  label?: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  rows?: number;
  className?: string;
};

export default function Textarea({
  label,
  id,
  value,
  onChange,
  placeholder,
  required,
  error,
  rows = 4,
  className,
}: TextareaProps) {
  return (
    <div className={cn(styles.group, className)}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}{required && <span className={styles.required}>*</span>}
        </label>
      )}
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={cn(styles.textarea, error && styles.textareaError)}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
