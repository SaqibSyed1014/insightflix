import Image from "next/image";

const testimonials = [
  {
    quote:
      "\" I've been working with Ola 1 Finance going on 3 years now and thus far have had great experience with them. They have always answered all my questions and assisted me with all my inquiries. Would highly recommend them and work with them again. \"",
    name: "Olivia Rhye",
    role: "CTO | Code hub solutions",
  },
  {
    quote:
      "\" I've been working with Ola 1 Finance going on 3 years now and thus far have had great experience with them. They have always answered all my questions and assisted me with all my inquiries. Would highly recommend them and work with them again. \"",
    name: "Olivia Rhye",
    role: "CTO | Code hub solutions",
  },
  {
    quote:
      "\" I've been working with Ola 1 Finance going on 3 years now and thus far have had great experience with them. They have always answered all my questions and assisted me with all my inquiries. Would highly recommend them and work with them again. \"",
    name: "Olivia Rhye",
    role: "CTO | Code hub solutions",
  },
];

function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <div className="bg-dark-card rounded-2xl p-4 flex flex-col gap-8 w-full min-w-[320px] max-w-[546px] shrink-0">
      <p className="text-lg leading-7 text-white font-medium font-[family-name:var(--font-satoshi)]">
        {quote}
      </p>
      <div className="flex items-center gap-3">
        <div className="relative w-[50px] h-[50px] rounded-full shadow-[0px_0px_74px_0px_rgba(181,255,30,0.2)] overflow-hidden">
          <Image
            src="/images/avatar.png"
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xl leading-[30px] text-white font-medium font-[family-name:var(--font-satoshi)]">
            {name}
          </p>
          <p className="text-sm leading-5 text-text-secondary font-[family-name:var(--font-satoshi)]">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SuccessStories() {
  return (
    <section className="relative py-20 flex flex-col items-center gap-16">
      {/*<div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#B5FF1E] to-[#B5FF1E33] blur-[250px] h-[94px]"></div>*/}

      <div className="flex flex-col items-center w-full">
        <p className="section-heading is-medium">
          Success Stories
        </p>
        <h2 className="section-subheading">
          Amazing Team, that&apos;s there for you.
        </h2>
      </div>

      <div className="w-full overflow-hidden relative">
        <div className="flex flex-col gap-8 py-8">
          <div className="flex gap-8 justify-center px-8 flex-wrap lg:flex-nowrap">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
          <div className="flex gap-8 justify-center px-8 flex-wrap lg:flex-nowrap">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i + 3} {...t} />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-dark)_100%)]" />
      </div>
    </section>
  );
}
