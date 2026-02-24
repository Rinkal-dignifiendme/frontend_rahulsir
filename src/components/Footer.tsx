'use client';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  companyName?: string;
  year?: number;
  links?: FooterLink[];
  logoSrc?: string;
  logoAlt?: string;
}

export function Footer({
  companyName = "Dignifiedme Technologies Private Limited",
  year = new Date().getFullYear(),
  links = [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
    { label: 'Security', href: '#security' },
    { label: 'Contact', href: '#contact' }
  ],
  logoSrc = '/logo.png',
  logoAlt = 'Logo'
}: FooterProps) {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <img 
            src={logoSrc} 
            alt={logoAlt} 
            className="footer-logo" 
          />
          <div className="footer-copy">
            © {year} {companyName}. All rights reserved.
          </div>
        </div>
        <ul className="footer-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}