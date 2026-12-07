import { type ContactInfo, telHref, zaloHref } from "@/data/site";

/** Nút gọi điện và chat Zalo nổi ở góc phải dưới, dùng số hotline trong /admin/settings. */
export default function FloatingContact({ contact }: { contact: ContactInfo }) {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 print:hidden">
      <a
        href={zaloHref(contact.hotline)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat Zalo ${contact.hotline}`}
        title={`Zalo: ${contact.hotline}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-brand-100 transition hover:scale-110 hover:bg-brand-dark"
      >
        <span className="text-[15px] font-extrabold tracking-tight">Zalo</span>
      </a>
      <a
        href={telHref(contact.hotline)}
        aria-label={`Gọi hotline ${contact.hotline}`}
        title={`Gọi ${contact.hotline}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-brand-100 transition hover:scale-110 hover:bg-brand-dark"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-30 motion-reduce:hidden" aria-hidden />
        <svg viewBox="0 0 24 24" fill="currentColor" className="relative h-6 w-6" aria-hidden>
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
        </svg>
      </a>
    </div>
  );
}
