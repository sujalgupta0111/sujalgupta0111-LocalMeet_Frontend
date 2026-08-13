// import { navigationLinks } from '@/constants/siteContent'

export default function Header() {
  return (
    <header className="site-header">
      <a href="#home" className="brand">
        Northstar Labs
      </a>
      <nav aria-label="Primary navigation" className="nav-links">
        {/* {navigationLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))} */}
      </nav>
    </header>
  )
}
