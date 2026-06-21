import Image from "next/image";

const industries = [
  { name: "Fintech", image: "/images/industry-fintech.png" },
  { name: "Retail & E-commerce", image: "/images/industry-retail.png" },
  { name: "Healthcare", image: "/images/industry-healthcare.png" },
  { name: "Manufacturing", image: "/images/industry-manufacturing.png" },
  { name: "Logistics", image: "/images/industry-logistics.png" },
    { name: "Your Industry?", image: "" },
];

function IndustryCard({
  name,
  image,
  className = "",
}: {
  name: string;
  image: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl group h-[500px] ${className}`}>
        {image.length ? <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
        /> : <div className="bg-black"></div>}
      <div className="absolute inset-0 bg-black/30 rounded-2xl" />
      <p className="absolute bottom-6 left-4 right-4 text-xl leading-[30px] font-medium text-white font-[family-name:var(--font-clash-display)]">
        {name}
      </p>
    </div>
  );
}

export default function IndustriesServed() {
  return (
    <section id="industries" className="py-20 flex flex-col items-center gap-16 px-8">
      <h2 className="section-subheading">
        Industries Served
      </h2>

      <div className="w-full grid grid-cols-1 md:grid-cols-7 gap-6">
        <IndustryCard
          {...industries[0]}
            className="sm:col-span-2"
        />
        <IndustryCard {...industries[1]} className="h-full" />
        <IndustryCard {...industries[2]} className="h-full" />
        <IndustryCard {...industries[3]} className="h-full" />
        <IndustryCard
          {...industries[4]}
          className="h-full"
        />
          <IndustryCard {...industries[5]} className="h-full" />
      </div>
    </section>
  );
}
