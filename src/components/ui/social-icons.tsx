import { Twitter, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LucideProps } from 'lucide-react';

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com' },
  { icon: Instagram, href: 'https://instagram.com' },
  { icon: Facebook, href: 'https://facebook.com' },
];

type SocialIconsProps = {
  className?: string;
  iconProps?: LucideProps;
};

export default function SocialIcons({ className, iconProps }: SocialIconsProps) {
  return (
    <div className={cn('flex items-center space-x-4', className)}>
      {socialLinks.map((link, index) => (
        <a
          key={index}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors duration-200"
          aria-label={`Follow us on ${link.icon.displayName}`}
        >
          <link.icon {...iconProps} />
        </a>
      ))}
    </div>
  );
}
