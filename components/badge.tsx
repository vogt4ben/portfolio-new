import { renderElement, type PartProps } from '@ui-sdk/react/primitive';
import { cn } from '@/lib/utils';

function Badge({ className, render, ...props }: PartProps<'div'>) {
  return renderElement(
    'div',
    {
      ...props,
      'data-slot': 'badge',
      className: cn(
        'inline-flex w-fit items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-normal text-foreground',
        className
      ),
    },
    render
  );
}

export { Badge };
