const variants = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  danger:
    'rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 font-medium text-rose-400 transition hover:bg-rose-500/20',
};

const Button = ({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  ...props
}) => (
  <button
    type={type}
    disabled={disabled}
    className={`${variants[variant] || variants.primary} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
