import { Container } from '@/components/container';
import Image from 'next/image';

const heroLines = [
  {
    label: "Hello I'm",
    value: 'Ben,',
    image: { src: '/person-image.png', alt: 'Person' },
  },
  {
    label: 'a product',
    value: 'designer',
    image: { src: '/laptop.png', alt: 'Laptop' },
  },
  {
    label: 'working at',
    value: 'Cequence',
    image: { src: '/cq-logo.png', alt: 'Cequence Security Logo' },
  },
  {
    label: 'based in',
    value: 'Texas',
    image: { src: '/texas-image.png', alt: 'Texas' },
  },
] as const;

const statements = [
  "I'm a design engineer who lives in that sweet spot between design and code.",
  'I believe the codebase is the source of truth for design.',
  "Great interfaces come down to hundreds of small decisions. The kind that most people won't consciously notice, but will definitely feel.",
  "The best design work happens when you're close to the code and close to the customer.",
];

export default function Home() {
  return (
    <Container>
      <section className="pb-14 pt-12 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-28">
        <h1 className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 font-serif text-[1.625rem] leading-[1.15] tracking-tight min-[420px]:text-[2rem] sm:gap-x-5 sm:gap-y-3 sm:text-5xl sm:leading-[1.12] lg:gap-y-4 lg:text-7xl">
          {heroLines.map((line) => (
            <HeroLine key={line.value} label={line.label} value={line.value} image={line.image} />
          ))}
        </h1>
      </section>

      <section id="about" className="border-t border-border py-12 sm:py-16 lg:py-20">
        <div className="space-y-6 text-base leading-relaxed sm:text-lg">
          {statements.map((statement) => (
            <p key={statement}>{statement}</p>
          ))}
        </div>
      </section>
    </Container>
  );
}

function HeroLine({
  label,
  value,
  image,
}: {
  label: string;
  value: string;
  image: { src: string; alt: string };
}) {
  return (
    <>
      <span className="inline-flex items-center justify-end gap-2 whitespace-nowrap text-right font-normal text-muted-foreground sm:gap-3">
        {label}
        <Image
          src={image.src}
          alt={image.alt}
          width={80}
          height={80}
          priority
          className="size-9 rounded-lg object-cover shadow-sm ring-1 ring-black/10 sm:size-12 sm:rounded-xl lg:size-16 dark:ring-white/15"
        />
      </span>
      <span className="flex items-center text-foreground">{value}</span>
    </>
  );
}
