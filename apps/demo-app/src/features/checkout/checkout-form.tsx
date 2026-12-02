import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '../../components/ui/button/index.ts';
import { Dialog } from '../../components/ui/dialog/index.ts';
import { Field } from '../../components/ui/field/index.ts';
import { validateCheckout, type CheckoutErrors } from './validate-checkout.ts';
import styles from './checkout-page.module.css';

/** The payment form. Invalid fields show errors beside them and focus moves to the first one. */
export function CheckoutForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [isConfirmOpen, setConfirmOpen] = useState(false);
  const errorMessages = Object.values(errors);

  // Move focus to the first invalid field after the errors have rendered.
  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string): string => {
      const value = data.get(name);
      return typeof value === 'string' ? value : '';
    };
    const next = validateCheckout({
      fullName: read('fullName'),
      email: read('email'),
      cardNumber: read('cardNumber'),
    });
    setErrors(next);
    if (Object.keys(next).length === 0) setConfirmOpen(true);
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={styles['form']}>
      {errorMessages.length > 0 ? (
        <div role="alert" className={styles['summary']}>
          <strong>Please fix {errorMessages.length} problem(s):</strong>
          <ul>
            {errorMessages.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <Field label="Full name" name="fullName" autoComplete="name" error={errors.fullName} />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field
        label="Card number"
        name="cardNumber"
        inputMode="numeric"
        autoComplete="off"
        hint="Demo only. Use any 16 digits."
        error={errors.cardNumber}
      />
      <Button type="submit">Review order</Button>

      <Dialog open={isConfirmOpen} onOpenChange={setConfirmOpen}>
        <Dialog.Content>
          <Dialog.Title>Place your order?</Dialog.Title>
          <Dialog.Description>
            You will be charged $29.00 for the Team plan. This is a demo, so nothing is sent
            anywhere.
          </Dialog.Description>
          <div className={styles['dialogActions']}>
            <Dialog.Close>Go back</Dialog.Close>
            <Dialog.Close variant="primary">Place order</Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog>
    </form>
  );
}
