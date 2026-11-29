import { renderElement, type PartProps } from '@ui-sdk/react/primitive';
import { cn } from '@/lib/utils';

function Badge({ className, render, ...props }: PartProps<'div'>) {
  return renderElement(
    'div',
    {
      ...props,
      'data-slot': 'badge',
      className: cn(
        'inline-flex w-fit items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-semibold text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        className
      ),
    },
    render
  );
}

export { Badge };
