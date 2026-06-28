import "../../styles/tokens.css";
import "./Button.css";
import type { ButtonProps } from "./Button.types";

export function Button({
  children,
  className,
  disabled,
  loading = false,
  size = "md",
  type = "button",
  variant = "default",
  ...rest
}: ButtonProps) {
  const classes = ["repo-button", className].filter(Boolean).join(" ");
  const isDisabled = disabled || loading;

  return (
    <button
      className={classes}
      data-size={size}
      data-variant={variant}
      disabled={isDisabled}
      type={type}
      {...rest}
    >
      {loading ? <span className="repo-button__spinner" aria-hidden /> : null}
      <span>{children}</span>
    </button>
  );
}
