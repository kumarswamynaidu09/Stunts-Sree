import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
  ref?: Ref<HTMLButtonElement>;
}

interface ButtonAsLinkProps extends BaseProps {
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", children, className } = props;
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");

  if (props.href !== undefined) {
    const { href, external, ariaLabel } = props;
    const isMailOrExternal = external || href.startsWith("http") || href.startsWith("mailto:");

    if (isMailOrExternal) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    children: _children,
    className: _className,
    href: _href,
    type = "button",
    ...buttonProps
  } = props;
  void _variant;
  void _children;
  void _className;
  void _href;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
