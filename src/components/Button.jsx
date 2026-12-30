function Button({ children, variant = "primary", type = "button" }) {
  const styles = {
    primary: "bg-neutral-700 hover:bg-neutral-600",
    outline: "border border-white/25 hover:bg-white/10",
  };

  return (
    <button
      type={type}
      className={`flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold text-white ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;
