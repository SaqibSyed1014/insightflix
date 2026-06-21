import GlassButton from "./GlassButton";

const steps = [
  {
    number: "1",
    title: "Discover & Consult",
    description:
      "We analyze your goals and challenges to define the right AI/data strategy.",
    position: "top" as const,
  },
  {
    number: "2",
    title: "Build & Develop",
    description:
      "Custom models, AI solutions, and scalable software tailored to your business needs.",
    position: "bottom" as const,
  },
  {
    number: "3",
    title: "Deploy & Integrate",
    description:
      "Seamless integration into your existing systems with cloud & DevOps support.",
    position: "top" as const,
  },
  {
    number: "4",
    title: "Optimize & Scale",
    description:
      "Continuous improvement, retraining, and scaling to keep your solutions future-ready.",
    position: "bottom" as const,
  },
];

function ProcessStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
  position: "top" | "bottom";
}) {
  return (
    <div className="flex items-center">
      <span className="text-[100px] lg:text-[120px] font-medium text-[#dce2f9] opacity-20 leading-none font-[family-name:var(--font-clash-display)] mr-[-20px] select-none">
        {number}
      </span>
      <div className="bg-dark-blue rounded-lg p-3 flex flex-col gap-4 w-[220px] lg:w-[240px] shadow-[-1px_0px_0px_rgba(0,0,0,0.07)]">
        <p className="text-lg leading-7 font-medium text-white whitespace-nowrap font-[family-name:var(--font-satoshi)]">
          {title}
        </p>
        <p className="text-sm leading-5 font-medium text-white font-[family-name:var(--font-satoshi)]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function ProcessFlow() {
  return (
    <section className="py-20 flex flex-col items-center gap-16 px-8">
      <h2 className="section-subheading">
        Service Process Flow
      </h2>

      <div className="w-full max-w-[1376px]">
        {/* Mobile: simple vertical stack */}
        <div className="flex flex-col gap-8 lg:hidden">
          {steps.map((step) => (
            <ProcessStep key={step.number} {...step} />
          ))}
        </div>

        {/* Desktop: zigzag layout */}
        <div className="hidden lg:block relative">
          {/* Connecting wave SVG */}
          <svg
            className="absolute top-[45%] left-[5%] w-[90%] h-[200px] -translate-y-1/2 z-0"
            viewBox="0 0 1200 200"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 150 C150 150, 200 50, 300 50 C400 50, 450 150, 600 150 C750 150, 800 50, 900 50 C1000 50, 1050 150, 1200 150"
              stroke="rgba(181,255,30,0.25)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
          </svg>

          {/* Connector dots */}
          <div className="absolute top-[45%] left-[13%] -translate-y-1/2 z-10">
            <div className="w-[49px] h-[49px] rounded-full border-[3px] border-brand bg-dark flex items-center justify-center shadow-[0px_16px_32px_-8px_rgba(12,12,13,0.4)]">
              <div className="w-3 h-3 rounded-full bg-brand" />
            </div>
          </div>
          <div className="absolute top-[45%] left-[38%] -translate-y-1/2 z-10">
            <div className="w-[49px] h-[49px] rounded-full border-[3px] border-brand bg-dark flex items-center justify-center shadow-[0px_16px_32px_-8px_rgba(12,12,13,0.4)]">
              <div className="w-3 h-3 rounded-full bg-brand" />
            </div>
          </div>
          <div className="absolute top-[45%] left-[63%] -translate-y-1/2 z-10">
            <div className="w-[49px] h-[49px] rounded-full border-[3px] border-brand bg-dark flex items-center justify-center shadow-[0px_16px_32px_-8px_rgba(12,12,13,0.4)]">
              <div className="w-3 h-3 rounded-full bg-brand" />
            </div>
          </div>
          <div className="absolute top-[45%] left-[88%] -translate-y-1/2 z-10">
            <div className="w-[49px] h-[49px] rounded-full border-[3px] border-brand bg-dark flex items-center justify-center shadow-[0px_16px_32px_-8px_rgba(12,12,13,0.4)]">
              <div className="w-3 h-3 rounded-full bg-brand" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 relative z-20">
            {/* Row 1: steps 1 & 3 at top */}
            <div className="col-start-1">
              <ProcessStep {...steps[0]} />
            </div>
            <div className="col-start-2" />
            <div className="col-start-3">
              <ProcessStep {...steps[2]} />
            </div>
            <div className="col-start-4" />
          </div>

          <div className="h-[60px]" />

          <div className="grid grid-cols-4 gap-4 relative z-20">
            {/* Row 2: steps 2 & 4 at bottom */}
            <div className="col-start-1" />
            <div className="col-start-2">
              <ProcessStep {...steps[1]} />
            </div>
            <div className="col-start-3" />
            <div className="col-start-4">
              <ProcessStep {...steps[3]} />
            </div>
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
