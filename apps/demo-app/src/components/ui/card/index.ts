import { CardBody } from './card-body.tsx';
import { CardFooter } from './card-footer.tsx';
import { CardTitle } from './card-title.tsx';
import { CardRoot } from './card.tsx';

export const Card = Object.assign(CardRoot, {
  Title: CardTitle,
  Body: CardBody,
  Footer: CardFooter,
});
export type { CardProps } from './card.tsx';
