import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const BUY_LINK = 'https://buy.stripe.com/dRm6oAcChauY5ON6fu7bW0h';
const DETAIL_LINK = 'https://modtypaperkit.vercel.app/';
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]';

const COPY = {
  th: {
    eyebrow: 'MODTY Paper Kit',
    title: 'ทำ Paper Collage แบบมี Workflow พร้อมใช้',
    lead: 'ระบบ Workflow พร้อม AI Skills 2 ตัว ช่วยตั้งแต่การสร้างภาพจนถึงการทำแอนิเมชัน ทำทีละขั้น ไม่ต้องเขียน Prompt ยาวซ้ำทุกครั้ง',
    price: '990 บาท',
    buy: 'ซื้อ Paper Kit',
    detail: 'ดูรายละเอียด',
    stepsTitle: 'นำไปทำอะไรได้บ้าง',
    steps: [
      'สร้างตัวละครและฉากกระดาษด้วย AI',
      'วาง Storyboard และแยกองค์ประกอบภาพ',
      'เปลี่ยนภาพนิ่งให้ขยับเป็นแอนิเมชัน',
      'ควบคุมการเคลื่อนไหวของตัวละครและวัตถุ',
      'ประกอบเป็นวิดีโอสำหรับทำคอนเทนต์',
    ],
    notes: ['ทำงานทีละขั้น', 'ไม่ต้องเขียน Prompt ยาวซ้ำ', 'ปรับสไตล์ให้เข้ากับแบรนด์ของคุณได้'],
  },
  en: {
    eyebrow: 'MODTY Paper Kit',
    title: 'Paper collage with a ready-made workflow',
    lead: 'A workflow system with 2 AI Skills that takes you from image creation to animation. One step at a time, no long prompts to retype.',
    price: '990 THB',
    buy: 'Buy Paper Kit',
    detail: 'See details',
    stepsTitle: 'What you can make',
    steps: [
      'Paper characters and scenes with AI',
      'Storyboards and separated layers',
      'Still images turned into animation',
      'Control over character and object motion',
      'Assembled into videos for your content',
    ],
    notes: ['Works one step at a time', 'No long prompts to retype', 'Adapts to your brand style'],
  },
};

export default function PaperKit({ en }) {
  const t = en ? COPY.en : COPY.th;
  const videoRef = useRef(null);

  // Play only while on screen; the browser also respects reduced motion by not autoplaying here.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section id="paperkit" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-[#F1EFE8] border-t border-[#E6E4DD]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-24 items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-sm text-[#6F6C63]">{t.eyebrow}</p>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-display font-medium leading-[1.1] tracking-tight text-[#111]">
              {t.title}
            </h2>
            <p className="mt-6 text-lg md:text-xl font-kanit font-light text-[#55534D] leading-relaxed">{t.lead}</p>

            <p className="mt-10 font-display font-medium text-4xl tabular-nums text-[#111]">{t.price}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={BUY_LINK}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#111] text-[#F9F8F4] text-sm font-medium hover:bg-[#2b2a27] active:scale-[0.98] transition-[background-color,transform] ${FOCUS}`}
              >
                {t.buy} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={DETAIL_LINK}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center justify-center h-12 px-6 rounded-lg border border-[#111]/25 text-sm font-medium text-[#111] hover:bg-[#111] hover:text-[#F9F8F4] transition-colors ${FOCUS}`}
              >
                {t.detail}
              </a>
            </div>
          </div>

          <div className="mx-auto lg:mx-0 w-[min(100%,300px)] aspect-[9/16] rounded-xl overflow-hidden border border-[#111]/15 bg-[#E6E2D6] shadow-[0_12px_32px_-16px_rgba(17,17,17,0.35)]">
            <video
              ref={videoRef}
              src="/media/paper-kit/paper-collage.mp4"
              poster="/media/paper-kit/paper-collage.jpg"
              muted
              loop
              playsInline
              controls
              preload="none"
              aria-label="Paper Kit"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <h3 className="font-display font-medium text-2xl text-[#111]">{t.stepsTitle}</h3>
          <ol className="mt-8 grid grid-cols-1 md:grid-cols-5 border-t border-[#111]/15">
            {t.steps.map((s, i) => (
              <li key={i} className="py-5 md:pr-6 border-b md:border-b-0 border-[#111]/10">
                <span className="font-mono text-sm tabular-nums text-[#8A877E]">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-2 text-[15px] leading-relaxed text-[#2b2a27]">{s}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-10 flex flex-col sm:flex-row gap-x-10 gap-y-2 text-sm text-[#55534D]">
            {t.notes.map((n) => (
              <li key={n} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A2A]" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
