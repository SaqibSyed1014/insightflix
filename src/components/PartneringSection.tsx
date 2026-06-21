import GlassButton from "./GlassButton";
import {SmileyIcon} from "@/utils/icons";
import {ReactNode} from "react";

const steps = [
  { icon: <SmileyIcon />, title: "AI/ML Strategy & Consulting" }
];

function StepCard({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="bg-dark-card flex flex-col justify-between h-[353px] w-full min-w-[200px] p-4">
      <div className="border border-text-primary rounded-xl p-1 w-fit">
        <div className="bg-text-primary rounded-lg p-2">
          <span>{icon}</span>
        </div>
      </div>
      <p className="text-xl leading-[30px] font-medium text-text-primary font-[family-name:var(--font-satoshi)]">
        {title}
      </p>
    </div>
  );
}

export default function PartneringSection() {
  return (
    <section className="py-20 flex flex-col items-center gap-2.5">
      <h2 className="section-subheading">
        Partnering With You at Every Step
      </h2>

      <div className="relative w-full overflow-hidden py-10">
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] font-medium uppercase text-white opacity-[0.02] whitespace-nowrap font-[family-name:var(--font-clash-display)] hidden xl:block">
          Partnering With You at Every Step
        </p>

        <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide relative z-10">
            <div className="hidden lg:block flex-1 h-px shrink-0 relative">
                <div className="w-full h-px bg-white/70"/>
                <div className="absolute right-[-1px] top-[-1.5px] size-[4px] bg-white rounded-full"></div>
            </div>
          {steps.map((step) => (
            <div key={step.title} className="shrink-0 w-[229px]">
              <StepCard {...step} />
            </div>
          ))}
            <div className="hidden lg:block flex-1 h-px shrink-0 relative">
                <div className="w-full h-px bg-white/70"/>
                <div className="absolute left-[-1px] top-[-1.5px] size-[4px] bg-white rounded-full"></div>
            </div>
        </div>
      </div>

      <div className="flex gap-5">
        <GlassButton href="#contact">I need free consultation</GlassButton>
        <GlassButton href="#" variant="secondary">
          Learn More
        </GlassButton>
      </div>
    </section>
  );
}
