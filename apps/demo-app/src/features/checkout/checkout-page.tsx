import { Clock } from '../../components/domain/clock/index.ts';
import { Card } from '../../components/ui/card/index.ts';
import { usePageTitle } from '../../hooks/use-page-title.ts';
import { CheckoutForm } from './checkout-form.tsx';
import styles from './checkout-page.module.css';

export function CheckoutPage() {
  usePageTitle('Checkout');
  return (
    <div className="page">
      <h1>Checkout</h1>
      <p className={styles['clockRow']}>
        Your cart is held for 15 minutes. Current time: <Clock />
      </p>
      <div className={styles['layout']}>
        <Card>
          <Card.Title>Payment details</Card.Title>
          <Card.Body>
            <CheckoutForm />
          </Card.Body>
        </Card>
        <Card aria-label="Order summary">
          <Card.Title>Order summary</Card.Title>
          <Card.Body>
            <p>Team plan, billed monthly</p>
            <p>
              <strong>$29.00</strong>
            </p>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
