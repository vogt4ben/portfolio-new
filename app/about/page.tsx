import { Badge } from '@/components/badge';
import { Container } from '@/components/container';
import { Card, CardContent } from '@/components/card';
import { Button } from '@ui-sdk/react/button';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <Container className="py-10 sm:py-16">
      <Button
        render={<Link href="/" />}
        className="inline-flex cursor-pointer items-center rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="mr-1 size-4" aria-hidden="true" />
        Back
      </Button>

      <header className="mt-8 sm:mt-10">
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">About Me</h1>
      </header>

      <section className="mt-8 grid items-start gap-8 md:mt-12 md:grid-cols-2 md:gap-14">
        <p className="text-base leading-relaxed sm:text-lg">
          When I&apos;m not designing or coding, you can find me on the golf course or spending time
          away from the screen with family and friends.
        </p>
        <Image
          src="/golf-course.png"
          alt="On the golf course"
          width={500}
          height={574}
          priority
          sizes="(min-width: 768px) 28rem, 100vw"
          className="aspect-[500/574] w-full rounded-xl object-cover"
        />
      </section>

      <section className="mt-16 sm:mt-24">
        <h2 className="font-serif text-3xl tracking-tight">Skills & Expertise</h2>
        <div className="mt-8 grid gap-10 sm:grid-cols-3">
          <SkillCategory
            title="Design"
            skills={['Design Systems', 'Prototyping', 'User Research']}
          />
          <SkillCategory title="Frontend" skills={['React', 'TypeScript']} />
          <SkillCategory title="Tools" skills={['Figma', 'Cursor', 'Claude Code']} />
        </div>
      </section>

      <section className="mt-16 sm:mt-24">
        <h2 className="font-serif text-3xl tracking-tight">Experience</h2>
        <div className="mt-8 space-y-4">
          <ExperienceCard
            title="Senior Product Designer"
            company="Cequence Security"
            period="2022 - Present"
            description="Leading the design of enterprise security products, focusing on user experience and accessibility."
          />
          <ExperienceCard
            title="Product Designer"
            company="Quest Diagnostics"
            period="2020 - 2022"
            description="Designed patient-facing applications and internal tools for healthcare providers."
          />
        </div>
      </section>
    </Container>
  );
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div>
      <h3 className="text-base font-medium">{title}</h3>
      <ul className="mt-3 flex flex-col items-start gap-2">
        {skills.map((skill) => (
          <li key={skill}>
            <Badge>{skill}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExperienceCard({
  title,
  company,
  period,
  description,
}: {
  title: string;
  company: string;
  period: string;
  description: string;
}) {
  return (
    <Card className="shadow-none">
      <CardContent>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-base font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground">{period}</p>
        </div>
        <p className="mt-1 text-sm font-medium text-muted-foreground">{company}</p>
        <p className="mt-3 text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
