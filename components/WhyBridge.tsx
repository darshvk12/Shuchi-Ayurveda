import type { CSSProperties } from "react";

/** Each line pairs something inherited from classical Ayurveda with how it is delivered today. */
const PAIRS: { then: [string, string]; now: [string, string] }[] = [
  {
    then: ["Classical texts", "Formulations rooted in Charaka, Sushruta, and Ashtanga Hridayam."],
    now: ["Modern protocols", "Blended with modern wellness protocols, in formats that fit today's routine."],
  },
  {
    then: ["Authentic herbs", "Premium-quality herbs from trusted growers and suppliers across India."],
    now: ["Certified craft", "Made in GMP and ISO certified facilities, free from artificial preservatives and parabens."],
  },
  {
    then: ["Rasayana principles", "Holistic care that works to restore the body's natural intelligence."],
    now: ["Verified purity", "Rigorous quality checks on every product for safety, efficacy, and authenticity."],
  },
];

const cap = "font-serif text-[clamp(20px,2vw,27px)] text-gold-light italic";
const title = "font-disp text-[clamp(19px,1.9vw,25px)] leading-[1.2] font-medium text-cream";
const body = "mt-[8px] text-[15px] leading-[1.65] text-[#c9d4c7]";

export default function WhyBridge() {
  return (
    <div className="relative mt-[clamp(44px,5.5vw,76px)]">
      {/* the spine joining the two columns */}
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-[17px] w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent md:left-1/2" />

      <div className="grid grid-cols-[35px_minmax(0,1fr)] gap-x-[18px] pb-[clamp(18px,2.4vw,30px)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:gap-x-[clamp(18px,3vw,44px)]" data-r="">
        <p className={`${cap} col-start-2 m-0 md:col-start-1 md:text-right`}>
          Ancient wisdom <span className="md:hidden">· modern wellness</span>
        </p>
        <span className="hidden md:block" />
        <p className={`${cap} m-0 hidden md:block`}>Modern wellness</p>
      </div>

      {PAIRS.map(({ then, now }, i) => (
        <div
          key={then[0]}
          data-r=""
          style={{ "--d": `${i * 0.08}s` } as CSSProperties}
          className="group grid grid-cols-[35px_minmax(0,1fr)] items-start gap-x-[18px] py-[clamp(20px,2.6vw,36px)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:items-center md:gap-x-[clamp(18px,3vw,44px)]"
        >
          <div className="col-start-2 row-start-1 md:col-start-1 md:text-right">
            <h3 className={title}>{then[0]}</h3>
            <p className={`${body} md:ml-auto md:max-w-[42ch]`}>{then[1]}</p>
          </div>

          <span className="relative col-start-1 row-span-2 row-start-1 grid size-[35px] place-items-center justify-self-center rounded-full border border-gold/60 bg-[#123325] font-disp text-[12px] tracking-[.06em] text-gold-light transition-colors duration-500 ease-brand group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-forest-deep md:col-start-2 md:row-span-1 md:size-[52px] md:text-[14px]">
            0{i + 1}
            {/* arms reaching out to each side */}
            <span aria-hidden="true" className="absolute top-1/2 right-full hidden h-px w-[clamp(14px,2.4vw,36px)] origin-right scale-x-50 bg-gold/55 transition-transform duration-500 ease-brand group-hover:scale-x-100 md:block" />
            <span aria-hidden="true" className="absolute top-1/2 left-full hidden h-px w-[clamp(14px,2.4vw,36px)] origin-left scale-x-50 bg-gold/55 transition-transform duration-500 ease-brand group-hover:scale-x-100 md:block" />
          </span>

          <div className="col-start-2 row-start-2 mt-[16px] border-t border-[rgba(236,217,168,.2)] pt-[16px] md:col-start-3 md:row-start-1 md:mt-0 md:border-0 md:pt-0">
            <h3 className={title}>{now[0]}</h3>
            <p className={`${body} md:max-w-[42ch]`}>{now[1]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
