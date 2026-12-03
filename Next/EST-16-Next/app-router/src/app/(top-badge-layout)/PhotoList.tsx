"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// 플러그인 등록은 모듈 최상단에서 한 번만
gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PhotoListProps {
  urls: string[];
}

export default function PhotoList({ urls }: PhotoListProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      // scope 안의 .photo-item만 선택됨
      const items = gsap.utils.toArray<HTMLLIElement>(".photo-item");

      items.forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 80,
          scale: 0.95,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%", // 아이템 상단이 화면 85% 지점에 닿으면 시작
            toggleActions: "play none none reverse", // 위로 다시 스크롤하면 되감기
            // markers: true, // 디버깅할 때 켜기
          },
        });
      });
    },
    // 언마운트 시 트윈·ScrollTrigger 자동 정리(revert), urls가 바뀌면 다시 생성
    { scope: listRef, dependencies: [urls] },
  );

  return (
    <ul ref={listRef} className="flex flex-col gap-20 p-3 items-center">
      {urls.map((url, i) => (
        <li key={url + i} className="photo-item">
          <Image
            src={url}
            alt="여러분들은 꼭 쓰세요"
            width={400}
            height={300}
            loading={i < 3 ? "eager" : "lazy"}
          />
        </li>
      ))}
    </ul>
  );
}
