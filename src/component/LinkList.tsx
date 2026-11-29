"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/component/LinkCard";
import type { LinkItem } from "@/data/profile";

type Props = {
  links: LinkItem[];
};

type Counts = Record<string, number>;

export default function LinkList({ links }: Props) {
  // 서버에서 값을 받기 전까지는 모두 0회로 표시
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { counts: Counts }) => {
        // 응답이 오기 전에 이미 눌러서 올라간 값이 있으면 더 큰 쪽을 유지
        setCounts((prev) => {
          const next = { ...data.counts };
          for (const [id, value] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, value);
          return next;
        });
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.error("클릭 수를 불러오지 못했습니다.", error);
      });

    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 반영하고, 서버 응답이 오면 실제 값으로 맞춤
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    // keepalive: 새 탭으로 이동하는 중에도 요청이 끝까지 전송되도록 함
    fetch(`/api/clicks/${encodeURIComponent(id)}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { count: number }) => {
        setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, data.count) }));
      })
      .catch((error) => {
        // 저장에 실패하면 화면에 미리 올린 1을 되돌림
        setCounts((prev) => ({ ...prev, [id]: Math.max((prev[id] ?? 1) - 1, 0) }));
        console.error("클릭 수를 저장하지 못했습니다.", error);
      });
  }

  return (
    <ul className="flex flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onOpen={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
