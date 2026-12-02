import { Button } from '../../components/ui/button/index.ts';
import { Card } from '../../components/ui/card/index.ts';
import { Link } from '../../router/index.ts';
import type { Plan } from './plans.ts';
import styles from './pricing-page.module.css';

export interface PlanGridProps {
  readonly plans: readonly Plan[];
}

/** Presentational: renders plans it is given, so any state can be shown by passing different data. */
export function PlanGrid({ plans }: PlanGridProps) {
  return (
    <ul className={styles['grid']}>
      {plans.map((plan) => (
        <li key={plan.id}>
          <Card className={plan.isFeatured ? styles['featured'] : undefined}>
            <Card.Title>{plan.name}</Card.Title>
            <Card.Body>
              <p className={styles['price']}>
                {plan.price}
                <span> / month</span>
              </p>
              <ul className={styles['features']}>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </Card.Body>
            <Card.Footer>
              <Button asChild variant={plan.isFeatured ? 'primary' : 'secondary'}>
                <Link to="/checkout">Choose {plan.name}</Link>
              </Button>
            </Card.Footer>
          </Card>
        </li>
      ))}
    </ul>
  );
}
