export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워 두면 이름 첫 글자를 표시합니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "이개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요.",
  image: "/profile.png",
  links: [
    { id: "github", title: "♣︎ 깃허브", url: "https://github.com/Dave-Lee9058" },
    { id: "blog", title: "☀︎ 블로그", url: "https://blog.naver.com/adsk12345" },
    { id: "email", title: "♕ 이메일", url: "mailto:ds9058.lee@gmail.com" },
  ],
};
