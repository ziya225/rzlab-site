import { forwardRef } from 'react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import clsx from 'clsx'

type ButtonVariants = 'primary' | 'secondary' | 'ghost'
type ButtonSizes = 'md' | 'lg'

type CommonProps = {
  children: ReactNode
  variant?: ButtonVariants
  size?: ButtonSizes
  href?: string
  className?: string
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>
type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>

const baseStyles =
  'inline-flex items-center justify-center rounded-full font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent'

const variantStyles: Record<ButtonVariants, string> = {
  primary:
    'bg-brand-accent text-brand-dark shadow-subtle hover:-translate-y-0.5 hover:shadow-card',
  secondary:
    'border border-white/30 text-white hover:border-white hover:-translate-y-0.5',
  ghost:
    'border border-brand-dark/20 text-brand-dark hover:border-brand-dark hover:-translate-y-0.5',
}

const sizeStyles: Record<ButtonSizes, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
}

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps | AnchorProps
>(({ children, variant = 'primary', size = 'md', className, href, ...props }, ref) => {
  const classes = clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)

  if (href) {
    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...(props as AnchorProps)}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      className={classes}
      {...(props as ButtonProps)}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'
