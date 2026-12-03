"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

// ScrollSmoother 구조: #smooth-wrapper(고정 뷰포트) > #smooth-content(실제로 움직이는 내용)
// 이 안에 들어간 요소의 ScrollTrigger는 자동으로 스무더와 같이 동작함
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    ScrollSmoother.create({
      // ───────── 기본 구조 ─────────
      // 화면에 고정되는 바깥 요소 (overflow: hidden + position: fixed가 자동으로 적용됨)
      wrapper: wrapperRef.current!,
      // 실제 내용이 들어 있고 transform으로 위아래로 움직이는 요소
      content: contentRef.current!,

      // ───────── 부드러움 ─────────
      // 실제 스크롤 위치를 따라잡는 데 걸리는 시간(초). 클수록 더 미끄러지듯 늦게 따라옴
      // 0 또는 false면 스무딩 없음 (기본값 0.8)
      smooth: 1.2,
      // 터치 기기에서의 smooth 값. 기본값 false(터치는 스무딩 없음), true면 0.8
      // 모바일은 손가락 움직임과 화면이 어긋나면 어색해서 아주 작게 주는 걸 추천
      smoothTouch: 0.1,
      // 스크롤 속도 배율. 2면 휠 한 번에 2배 이동, 0.5면 절반만 이동 (기본값 1)
      speed: 1,
      // 따라잡을 때 쓰는 이징 곡선. "power2", "sine.out" 등 GSAP 이징 이름 사용 가능 (기본값 "expo")
      ease: "expo",

      // ───────── 패럴랙스 효과 ─────────
      // true면 요소에 data-speed / data-lag 속성을 붙여서 효과를 줄 수 있음
      //   data-speed="0.5"  → 스크롤보다 절반 속도로 움직임 (배경처럼 느리게)
      //   data-speed="1.5"  → 스크롤보다 빠르게 움직임
      //   data-speed="auto" → 부모 영역 안에서 넘치는 만큼 자동 계산 (이미지 패럴랙스에 유용)
      //   data-lag="0.3"    → 0.3초 늦게 따라옴 (살짝 뒤처지는 느낌)
      // 문자열(선택자)이나 요소 배열을 주면 그 요소들만 효과 적용
      effects: true,
      // data 속성 이름 앞에 붙일 접두사. "scroll-"이면 data-scroll-speed, data-scroll-lag로 써야 함
      // 다른 라이브러리와 data-speed 이름이 겹칠 때 사용 (기본값 "")
      effectsPrefix: "",
      // 효과 요소가 화면 밖에 있을 때도 미리 계산을 시작하는 여유 거리(px)
      // 화면 가장자리에서 효과가 툭 끊겨 보이면 값을 키우면 됨 (기본값 0)
      effectsPadding: 0,
      // 효과 계산을 특정 구역(section)이 화면에 보일 때만 하도록 제한 → 성능 최적화
      // 긴 페이지에서 data-speed 요소가 많을 때 사용
      // sections: ".section",

      // ───────── 모바일/스크롤 동작 ─────────
      // 스크롤을 메인 스레드에서 처리하도록 강제
      // 모바일 주소창이 나타나거나 숨으면서 화면이 덜컹거리는 현상, 스크롤과 애니메이션이 어긋나는 현상을 줄여줌
      normalizeScroll: true,
      // transform 값을 정수 픽셀로 반올림. 글자가 흐릿해 보일 때 true로 (기본값 false)
      // ※ 실제로 동작하는 옵션이지만 GSAP 타입 정의에 빠져 있어서 TS 에러가 남 → 쓰려면 위에 // @ts-expect-error 추가
      // wholePixels: true,
      // 내용 높이가 바뀌면 (이미지 로딩, 페이지 이동 등) 자동으로 다시 계산 (기본값 true)
      autoResize: true,

      // ───────── 콜백 ─────────
      // 스크롤로 위치가 바뀔 때마다 실행 (매 프레임 실행되니 무거운 작업 금지)
      // self.progress: 전체 스크롤 진행률 0~1, self.getVelocity(): 현재 속도
      // onUpdate: (self) => {
      //   console.log(self.progress.toFixed(2));
      // },
      // 스크롤이 완전히 멈췄을 때 실행
      onStop: () => {
        // console.log("스크롤 멈춤");
      },
      // 탭 키 등으로 화면 밖 요소에 포커스가 갔을 때 실행
      // false를 반환하면 그 요소로 자동 스크롤하지 않음
      onFocusIn: () => {
        return true;
      },
    });
    // 언마운트 시 useGSAP가 스무더까지 자동으로 kill(revert)
  });

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content" ref={contentRef} className="min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
}
