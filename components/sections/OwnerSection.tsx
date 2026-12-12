import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";

export function OwnerSection() {
  return (
    <section id="owner" className="section">
      <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal mask>
          <Image src="/images/owner.jpg" alt="Portrait of Deepak Chapagain of Jai Baishno Devi Traders" width={864} height={1152} sizes="(min-width: 1024px) 42vw, 90vw" className="aspect-[4/5] w-full rounded-card object-cover object-[50%_60%] max-lg:max-w-[70svh]" />
        </Reveal>
        <Reveal>
          <h2>A Legacy Built on Hard Work and Trust</h2>
          <p className="mt-5 font-semibold text-olive">Deepak Chapagain, {SITE.name}</p>
          <div className="mt-7 max-w-[60ch] space-y-5 text-lg">
            <p>At 45, Deepak Chapagain continues to carry forward a family business built on generations of hard work, honesty, and dedication. What began with his grandfather has been carried forward by the family with the same belief in earning an honest living and building meaningful relationships.</p>
            <p>For him, business is not just about buying and selling agricultural products; it is about keeping promises, earning people&apos;s trust, and maintaining relationships that last.</p>
          </div>
          <p className="mt-8 max-w-[26ch] font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] leading-snug text-forest">Our business is our legacy. Your trust is our greatest responsibility.</p>
          <div className="mt-9 max-w-[60ch] border-t border-line pt-7 text-muted">
            <p>Thank you for your interest in Jai Baishno Devi Traders. We look forward to understanding your requirements and building a reliable business relationship.</p>
            <p className="mt-4 font-serif text-xl text-forest">{SITE.name}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
