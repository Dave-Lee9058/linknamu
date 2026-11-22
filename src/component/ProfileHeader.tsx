import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자 + 안쪽 하이라이트로 살짝 떠 있는 입체감 */}
      <div className="relative size-32 overflow-hidden rounded-full bg-orange-100 shadow-[0_18px_40px_-14px_rgba(170,90,40,0.45),0_4px_10px_-4px_rgba(170,90,40,0.2)] ring-4 ring-white/90 sm:size-36">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="144px" className="object-cover" priority />
        ) : (
          <span className="flex size-full items-center justify-center text-5xl font-bold text-orange-400" aria-hidden>
            {name.charAt(0)}
          </span>
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_2px_6px_rgba(255,255,255,0.6),inset_0_-6px_12px_rgba(120,60,20,0.12)]"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-800">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-pretty text-stone-500">{bio}</p>
    </header>
  );
}
