import Image from "next/image";
import GlassButton from "@/components/GlassButton";

export default function MissionSection() {
  return (
    <section className="py-20 px-8">
      <div className="relative w-full bg-[#003153] rounded-3xl overflow-hidden min-h-[300px] flex items-center">
        <Image
          src="/images/mission-bg1.png"
          alt=""
          fill
          className="object-cover opacity-[2%]"
        />
        <div className="absolute right-0 top-0 z-10 bottom-0 size-[342px]">
          <Image
            src="/images/reporting.jpg"
            alt=""
            width={342}
            height={342}
            className="object-cover !size-full"
          />
          <div className="absolute inset-0 bg-[linear-gradient(267.44deg,rgba(0,0,0,0)_23.89%,#003152_92.87%)]"></div>
        </div>

        <div className="relative z-10 space-y-[45px] p-12 w-full max-w-[830px]">
          <h2 className="text-[40px] leading-[48px] font-medium uppercase text-white font-[family-name:var(--font-clash-display)]">
            Our Mission is to Bring the Power of AI to Every Business
          </h2>
          <GlassButton href="#contact">
            Free Download
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
