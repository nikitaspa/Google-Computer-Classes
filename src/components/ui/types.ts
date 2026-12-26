export type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'success';
export type Size = 'sm' | 'md' | 'lg';
export type State = 'default' | 'error' | 'success' | 'warning';

export type ButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
};

export type InputProps = {
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  label?: string;
  id?: string;
  name?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  className?: string;
};

export type SelectProps = {
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  label?: string;
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  options: Array<{ label: string; value: string; disabled?: boolean }>;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
};

export type TextareaProps = {
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  label?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  rows?: number;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
};

export type BadgeProps = {
  children: React.ReactNode;
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  rounded?: boolean;
  className?: string;
};

export type CardProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

export type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export type DialogProps = ModalProps;

export type TabsProps = {
  tabs: Array<{ id: string; label: string; content: React.ReactNode }>;
  defaultTab?: string;
  className?: string;
};

export type TableProps = {
  columns: Array<{ key: string; label: string; align?: 'left' | 'center' | 'right' }>;
  rows: Array<Record<string, string | number | React.ReactNode>>;
  caption?: string;
  className?: string;
};

export type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export type BreadcrumbProps = {
  items: Array<{ label: string; href?: string; current?: boolean }>;
  className?: string;
};

export type AlertProps = {
  title?: string;
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  className?: string;
};

export type SkeletonProps = {
  height?: number | string;
  width?: number | string;
  rounded?: boolean;
  className?: string;
};

export type EmptyStateProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
};

export type LoadingStateProps = {
  label?: string;
  className?: string;
};
