import { Badge } from '@/components/badge';
import { Card, CardContent } from '@/components/card';
import BottomNav from '@/components/bottom-nav';
import ImageWithLoading from '@/components/image-with-loading';
import TopBlur from '@/components/top-blur';
import { Button } from '@ui-sdk/react/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div id="content" className="min-h-screen flex flex-col max-w-[480px] mx-auto pb-28 pt-16">
      <TopBlur />

      <div className="px-6 py-4 relative z-0">
        <Button
          render={<Link href="/" />}
          className="flex items-center text-sm text-muted-foreground transition-colors cursor-pointer hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
      </div>

      <header className="px-6 mb-6">
        <h1 className="font-['Instrument_Serif'] text-3xl font-bold tracking-tight text-primary">
          About Me
        </h1>
      </header>

      <section className="px-6 mb-8">
        <p className="text-sm mb-4">
          When I&apos;m not designing or coding, you can find me on the golf course or spending time
          away from the screen with family and friends.
        </p>
        <ImageWithLoading
          src="/golf-course.png"
          alt="On the golf course"
          width={800}
          height={600}
          className="w-full rounded-xl object-cover mb-4 aspect-[4/3]"
        />
      </section>

      <section className="px-6 mb-8">
        <h2 className="font-['Instrument_Serif'] text-xl font-bold mb-4">Skills & Expertise</h2>

        <div className="grid grid-cols-3 gap-4">
          <SkillCategory
            title="Design"
            skills={['Design Systems', 'Prototyping', 'User Research']}
          />
          <SkillCategory title="Frontend" skills={['React', 'TypeScript']} />
          <SkillCategory title="Tools" skills={['Figma', 'Cursor', 'Claude Code']} />
        </div>
      </section>

      <section className="px-6 mb-8">
        <h2 className="font-['Instrument_Serif'] text-xl font-bold mb-4">Experience</h2>

        <div className="space-y-4">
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

      <BottomNav />
    </div>
  );
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div>
      <h3 className="text-base font-medium mb-2">{title}</h3>
      <div className="flex flex-col gap-1">
        {skills.map((skill) => (
          <Badge key={skill} className="justify-start font-normal">
            {skill}
          </Badge>
        ))}
      </div>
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
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-base font-medium">{title}</h3>
          <span className="text-xs text-muted-foreground">{period}</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground mb-2">{company}</p>
        <p className="text-sm">{description}</p>
      </CardContent>
    </Card>
  );
}
