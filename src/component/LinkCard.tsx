type Props = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-3xl border border-white/70 bg-white/45 px-6 py-4 text-center text-[15px] font-semibold text-stone-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_24px_-12px_rgba(160,90,50,0.3)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:text-stone-900 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_30px_-12px_rgba(160,90,50,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
    </a>
  );
}
