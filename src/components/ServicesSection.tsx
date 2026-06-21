import GlassButton from "./GlassButton";
import { NetworkIcon, BrainIcon, AiIcon, SettingsIcon } from "@/utils/icons";
import {ReactNode} from "react";

const services = [
  {
    icon: <NetworkIcon />,
    title: "AI & Machine Learning Solutions",
    description: "Predictive analytics, NLP, computer vision.",
  },
  {
    icon: <BrainIcon />,
    title: "Data Engineering & Big Data",
    description: "Data pipelines, cloud migration, real-time processing.",
  },
  {
    icon: <AiIcon />,
    title: "Business Intelligence & Analytics",
    description: "AI-powered apps, automation tools.",
  },
  {
    icon: <SettingsIcon />,
    title: "Custom Software Development",
    description: "Dashboards, reporting, KPI tracking.",
  },
];

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
      <div className="relative group h-full">
          <div
              className="flex flex-col h-full gap-[220px] min-w-[250px] relative z-10 p-5 rounded-xl overflow-hidden bg-[#011624]">
              <div className="text-[#5894BC] group-hover:text-[#B5FF1E] transition">
                  {icon}
              </div>
              <div className="flex flex-col gap-4">
                  <p className="text-xl font-medium text-text-primary font-[family-name:var(--font-satoshi)]">
                      {title}
                  </p>
                  <p className="text-sm text-text-secondary font-[family-name:var(--font-satoshi)]">
                      {description}
                  </p>
              </div>
          </div>


          <div
              className="bg-[#B5FF1E] absolute inset-[1px] rounded-xl group-hover:bottom-[-3px] group-hover:right-[-3px] transition-all"></div>
      </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="bg-dark py-20 flex flex-col items-center gap-16">
      <div className="relative w-full max-w-[968px] flex flex-col items-center">
        <p className="section-heading">
          Services
        </p>
        <p className="section-subheading">
          What We Do Best
        </p>
      </div>

      <div className="flex gap-5">
        <GlassButton href="#contact">Contact Us</GlassButton>
        <GlassButton href="#" variant="secondary">
          Learn More
        </GlassButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-8 w-full">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-8 w-full">
        {services.map((service, i) => (
          <ServiceCard key={`row2-${i}`} {...service} />
        ))}
      </div>
    </section>
  );
}
