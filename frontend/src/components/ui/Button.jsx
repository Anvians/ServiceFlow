import { Link } from 'react-router';

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50',
};

// Renders a router link, external link or button depending on the props given.
export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={classes} {...props} />;
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...props} />
    );
  return <button type="button" className={classes} {...props} />;
}
