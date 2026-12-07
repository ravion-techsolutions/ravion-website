import { ArrowRight } from 'lucide-react'

export default function Button({
  as,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  showArrow = false,
  className = '',
  children,
  ...props
}) {
  const Tag = as || (href ? 'a' : 'button')
  const classes = [
    'btn',
    `btn--${variant}`,
    size === 'sm' ? 'btn--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const external = href && /^https?:\/\//.test(href)
  const linkProps = href
    ? {
        href,
        ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
      }
    : {}

  return (
    <Tag className={classes} {...linkProps} {...props}>
      {Icon && <Icon aria-hidden="true" />}
      <span>{children}</span>
      {showArrow && <ArrowRight className="lucide-arrow-right" aria-hidden="true" />}
    </Tag>
  )
}
