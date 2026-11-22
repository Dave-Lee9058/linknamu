import ProfileHeader from "@/component/ProfileHeader";
import LinkCard from "@/component/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      {/* 배경 장식: 글래스 카드 뒤로 은은하게 비치는 따뜻한 빛 번짐 */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-28 size-80 rounded-full bg-amber-200/60 blur-3xl" />
        <div className="absolute -right-24 top-1/3 size-72 rounded-full bg-orange-300/35 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 size-96 rounded-full bg-rose-200/50 blur-3xl" />
      </div>

      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-7 py-16 sm:px-6 sm:py-24">
        {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        {/* 하단: 링크 카드 세로 목록 */}
        <nav aria-label="링크 목록" className="mt-12">
          <ul className="flex flex-col gap-4 sm:gap-5">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard title={link.title} url={link.url} />
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
