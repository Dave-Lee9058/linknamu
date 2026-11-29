import type { MouseEvent } from "react";

type Props = {
  title: string;
  url: string;
  count: number;
  /** 링크가 열릴 때(클릭, 키보드 Enter, 휠 클릭) 호출 */
  onOpen: () => void;
};

export default function LinkCard({ title, url, count, onOpen }: Props) {
  // 휠(가운데) 버튼 클릭은 onClick이 아니라 onAuxClick으로 들어옴
  function handleAuxClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button === 1) onOpen();
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      onAuxClick={handleAuxClick}
      className="relative block w-full rounded-3xl border border-white/70 bg-white/45 px-16 py-4 text-center text-[15px] font-semibold text-stone-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_24px_-12px_rgba(160,90,50,0.3)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:text-stone-900 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_30px_-12px_rgba(160,90,50,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
      <span className="absolute inset-y-0 right-5 flex items-center text-xs font-medium tabular-nums text-stone-400">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
