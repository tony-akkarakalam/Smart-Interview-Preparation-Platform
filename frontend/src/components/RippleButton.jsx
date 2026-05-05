export function RippleButton({ children, className = '', variant = 'primary', ...props }) {
  const styles = {
    primary: 'bg-gradient-to-r from-cyanline to-violetline text-gray-950 dark:text-gray-950 shadow-neumorph',
    secondary: 'glass text-gray-900 hover:border-cyanline/70 dark:text-gray-100 dark:hover:border-cyanline/60',
    danger: 'bg-coral text-gray-950 dark:text-gray-950 shadow-neumorph'
  };

  function setRipple(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--ripple-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--ripple-y', `${event.clientY - rect.top}px`);
  }

  return (
    <button
      {...props}
      onPointerDown={setRipple}
      className={`ripple inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
