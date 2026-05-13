import { cn } from '@/lib/utils';
import styles from './Input.module.css';

type InputProps = {
  label?: string;
  id: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
};

export default function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  error,
  className,
}: InputProps) {
  return (
    <div className={cn(styles.group, className)}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}{required && <span className={styles.required}>*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={cn(styles.input, error && styles.inputError)}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
