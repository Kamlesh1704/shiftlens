import { Button } from '../../components/ui/button/index.ts';
import { Card } from '../../components/ui/card/index.ts';
import heroUrl from '../../assets/hero.svg';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { Link } from '../../router/index.ts';
import { HIGHLIGHTS } from './highlights.ts';
import styles from './home-page.module.css';

export function HomePage() {
  usePageTitle('Home');
  return (
    <div className="page">
      <section className={styles['hero']}>
        <div>
          <h1 className={styles['headline']}>Everything for a calmer workday</h1>
          <p className={styles['lead']}>
            A small shop with honest prices, fast delivery and no surprises at checkout.
          </p>
          <div className={styles['actions']}>
            <Button asChild>
              <Link to="/pricing">See pricing</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/dashboard">Open dashboard</Link>
            </Button>
          </div>
        </div>
        <img src={heroUrl} width={640} height={400} alt="Abstract blue shapes and a product card" />
      </section>

      <section aria-labelledby="highlights-title">
        <h2 id="highlights-title">Why shop here</h2>
        <ul className={styles['grid']}>
          {HIGHLIGHTS.map((item) => (
            <li key={item.id}>
              <Card className={styles['hoverCard']}>
                <Card.Title>{item.title}</Card.Title>
                <Card.Body>{item.text}</Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
