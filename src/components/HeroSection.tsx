import Image from "next/image";
import GlassButton from "./GlassButton";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-dark pb-[86px] shadow-[0_94px_250px_0_#B5FF1E33]">
      <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: "0px 94px 250px 0px rgba(181,255,30,0.15)" }} />

        <div className="relative h-full w-full flex justify-center z-30 mt-[20%]">
            <div className="flex flex-col gap-[26px] items-center flex-1">
                <div className="flex items-center gap-2.5 w-full pointer-events-none z-20">
                    <div className="h-px w-[186px] bg-white/20"/>
                    <span
                        className="px-6 py-2 rounded-full border border-white/35 backdrop-blur-[7.58px] text-text-muted text-base tracking-[1.6px] uppercase font-[family-name:var(--font-satoshi)] font-medium shadow-[0px_0px_48px_0px_rgba(255,255,255,0.15)]">
                        Artificial
                    </span>
                    <div className="flex-1 h-px bg-white/20"/>
                </div>

                <div className="w-[93%]">
                    <Image
                        src="/images/intelligence-text.svg"
                        alt="INTELLIGENCE"
                        width={1338}
                        height={133}
                        className="w-full h-auto"
                        priority
                    />
                </div>

                <div className="flex items-center gap-2.5 w-full pointer-events-none">
                    <div className="flex-1 h-px bg-white/20"/>
                    <span
                        className="relative z-20 px-6 py-2 rounded-full border border-white/35 backdrop-blur-[7.58px] text-text-muted text-base tracking-[1.6px] uppercase font-[family-name:var(--font-satoshi)] font-medium shadow-[0px_0px_48px_0px_rgba(255,255,255,0.15)]">
                        Generative Artificial
                    </span>
                    <div className="h-px w-[60px] bg-white/20"/>
                </div>
            </div>

            <div className="absolute top-[-148px] left-1/2 -translate-x-1/2 w-[55%] max-w-[771px] aspect-[771/519] z-10">
                <div className="absolute top-[84px] left-1/2 -translate-x-1/2 w-[212px] h-[219px] rounded-full bg-[#98F100] opacity-70 blur-[424px]" />
                <Image
                    src="/images/robot.png"
                    alt="AI Robot"
                    fill
                    className="object-contain"
                    priority
                />
            </div>
        </div>

      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 w-[212px] h-[219px] pointer-events-none">
        <div className="w-full h-full rounded-full bg-brand/20 blur-[100px]" />
      </div>
      <div className="absolute right-0 top-[40%] w-[212px] h-[219px] pointer-events-none">
        <div className="w-full h-full rounded-full bg-brand/10 blur-[80px]" />
      </div>
      <div className="absolute left-0 top-[40%] w-[212px] h-[219px] pointer-events-none">
        <div className="w-full h-full rounded-full bg-brand/10 blur-[80px]" />
      </div>

        <div className="flex justify-between relative z-30 px-6 2xl:px-8">
            <div className="w-[471px] max-w-[calc(100%-64px)] flex flex-col gap-6 mt-5">
                <h1 className="text-[40px] leading-[48px] font-medium uppercase text-white font-[family-name:var(--font-clash-display)]">
                    Driving Business Growth with AI &amp; Data Science
                </h1>
                <p className="text-base leading-6 text-[#e8e8e8] font-medium font-[family-name:var(--font-satoshi)]">
                    Harness the power of data, machine learning, and intelligent
                    automation to unlock new opportunities &amp; optimize operations.
                </p>
                <div className="flex gap-5">
                    <GlassButton href="#contact">Contact Us</GlassButton>
                    <GlassButton href="#services" variant="secondary">
                        Learn More
                    </GlassButton>
                </div>
            </div>

            <div className="mt-[77px] w-[237px] bg-black/15 rounded-[20px] p-3 flex flex-col gap-2 z-10 hidden lg:flex">
                <div className="relative w-full aspect-[237/145] rounded-lg overflow-hidden">
                    <Image
                        src="/images/case-study.png"
                        alt="Ecommerce & Retail"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex items-start gap-2">
                    <p className="flex-1 text-base leading-6 text-[#e8e8e8] font-medium font-[family-name:var(--font-satoshi)]">
                        Ecommerce &amp; Retail
                    </p>
                    <svg className="w-6 h-6 text-[#e8e8e8] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                </div>
                <div className="flex items-center gap-2">
                    <p className="flex-1 text-sm leading-5 text-[#e8e8e8] font-medium font-[family-name:var(--font-satoshi)]">
                        Case Study
                    </p>
                    <div className="flex items-baseline gap-1 text-[#e8e8e8]">
                        <span className="text-base leading-6 font-medium font-[family-name:var(--font-satoshi)]">01</span>
                        <span className="text-2xl leading-9 font-medium font-[family-name:var(--font-clash-display)]">/04</span>
                    </div>
                </div>
            </div>
        </div>

    </section>
  );
}
