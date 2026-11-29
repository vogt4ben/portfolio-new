import { renderElement, type PartProps } from '@ui-sdk/react/primitive';
import { cn } from '@/lib/utils';

function Card({ className, render, ...props }: PartProps<'div'>) {
  return renderElement(
    'div',
    {
      ...props,
      'data-slot': 'card',
      className: cn(
        'rounded-[1rem] border bg-card text-card-foreground shadow-[0px_2px_0px_rgba(0,0,0,0.1)]',
        className
      ),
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
      className: cn('p-6 pt-0', className),
    },
    render
  );
}

export { Card, CardContent };
