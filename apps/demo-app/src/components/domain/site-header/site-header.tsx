import { Link, useLocation } from '../../../router/index.ts';
import styles from './site-header.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/checkout', label: 'Checkout' },
  { to: '/profile', label: 'Profile' },
  { to: '/dashboard', label: 'Dashboard' },
] as const;

/** The sticky site header shared by every page. A change here shows up on all five. */
export function SiteHeader() {
  const { pathname } = useLocation();
  return (
    <header className={styles['header']}>
      <div className={styles['inner']}>
        <Link to="/" className={styles['brand']}>
          Demo shop
        </Link>
        <nav aria-label="Main">
          <ul className={styles['list']}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={styles['link']}
                  aria-current={pathname === item.to ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
