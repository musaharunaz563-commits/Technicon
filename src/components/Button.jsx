import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[5px] px-6 py-3.5 font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  filled: "bg-primary text-white hover:bg-primary-2 focus-visible:outline-primary",
  outlined: "border border-primary bg-white text-primary hover:bg-secondary focus-visible:outline-primary",
  white: "bg-white text-primary hover:bg-secondary focus-visible:outline-white",
  outlineWhite: "border border-white text-white hover:bg-white/10 focus-visible:outline-white",
};

export default function Button({ to, variant = "filled", className = "", children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
