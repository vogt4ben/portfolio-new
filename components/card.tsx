import { renderElement, type PartProps } from '@ui-sdk/react/primitive';
import { cn } from '@/lib/utils';

function Card({ className, render, ...props }: PartProps<'div'>) {
  return renderElement(
    'div',
    {
      ...props,
      'data-slot': 'card',
      className: cn('rounded-xl border bg-card text-card-foreground shadow-sm', className),
    },
    render
  );
}

function CardContent({ className, render, ...props }: PartProps<'div'>) {
  return renderElement(
    'div',
    {
      ...props,
      'data-slot': 'card-content',
      className: cn('p-5 sm:p-6', className),
    },
    render
  );
}

export { Card, CardContent };
