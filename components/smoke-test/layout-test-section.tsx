"use client";

import { useEffect, useState } from "react";
import { SectionContainer } from "./section-container";

// 레이아웃 & 유틸리티 테스트 섹션
// 반응형 그리드, breakpoint, shadow, border 검증
export function LayoutTestSection() {
  const [screenWidth, setScreenWidth] = useState<number | null>(null);
  const [currentBreakpoint, setCurrentBreakpoint] = useState<string>("");

  useEffect(() => {
    // 초기 크기 설정
    const updateSize = () => {
      const width = window.innerWidth;
      setScreenWidth(width);

      // breakpoint 결정
      if (width < 768) {
        setCurrentBreakpoint("Mobile (< 768px)");
      } else if (width < 1024) {
        setCurrentBreakpoint("Tablet (768px - 1023px)");
      } else if (width < 1280) {
        setCurrentBreakpoint("Desktop (1024px - 1279px)");
      } else {
        setCurrentBreakpoint("Wide (≥ 1280px)");
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <SectionContainer
      title="레이아웃 & 유틸리티"
      description="컨테이너 크기, breakpoint, shadow, border 검증"
    >
      <div className="space-y-8">
        {/* 화면 크기 정보 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">화면 정보</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">화면 너비</p>
              <p className="text-lg font-semibold">
                {screenWidth ? `${screenWidth}px` : "로딩 중..."}
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">
                현재 Breakpoint
              </p>
              <p className="text-lg font-semibold">{currentBreakpoint}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            💡 브라우저 크기를 변경하면 정보가 실시간으로 업데이트됩니다.
          </p>
        </div>

        {/* 반응형 그리드 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">반응형 그리드</h3>
          <p className="text-xs text-muted-foreground mb-4">
            grid-cols-1 md:grid-cols-2 lg:grid-cols-3 - 모바일 1열 → 태블릿 2열
            → 데스크톱 3열
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div
                key={num}
                className="border rounded-lg p-4 bg-card text-center"
              >
                <p className="font-semibold">항목 {num}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shadow 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Shadow</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border rounded-lg p-4 shadow-xs">
              <p className="text-xs font-medium">shadow-xs</p>
            </div>
            <div className="border rounded-lg p-4 shadow-sm">
              <p className="text-xs font-medium">shadow-sm</p>
            </div>
            <div className="border rounded-lg p-4 shadow-md">
              <p className="text-xs font-medium">shadow-md</p>
            </div>
            <div className="border rounded-lg p-4 shadow-lg">
              <p className="text-xs font-medium">shadow-lg</p>
            </div>
          </div>
        </div>

        {/* Border 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Border</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-xs font-medium">border</p>
            </div>
            <div className="border-2 rounded-lg p-4">
              <p className="text-xs font-medium">border-2</p>
            </div>
            <div className="border border-primary rounded-lg p-4">
              <p className="text-xs font-medium">border-primary</p>
            </div>
            <div className="border border-destructive rounded-lg p-4">
              <p className="text-xs font-medium">border-destructive</p>
            </div>
          </div>
        </div>

        {/* Border Radius */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Border Radius</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="w-20 h-20 bg-primary rounded border">
              <p className="text-xs mt-8 text-center">rounded</p>
            </div>
            <div className="w-20 h-20 bg-primary rounded-md border">
              <p className="text-xs mt-8 text-center">rounded-md</p>
            </div>
            <div className="w-20 h-20 bg-primary rounded-lg border">
              <p className="text-xs mt-8 text-center">rounded-lg</p>
            </div>
            <div className="w-20 h-20 bg-primary rounded-xl border">
              <p className="text-xs mt-8 text-center">rounded-xl</p>
            </div>
          </div>
        </div>

        {/* Spacing 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Spacing (Gap)</h3>
          <div className="space-y-4">
            <div className="space-y-1 border rounded-lg p-4 bg-muted/50">
              <p className="text-xs font-medium">space-y-1</p>
              <p className="text-xs">항목 1</p>
              <p className="text-xs">항목 2</p>
              <p className="text-xs">항목 3</p>
            </div>
            <div className="space-y-4 border rounded-lg p-4 bg-muted/50">
              <p className="text-xs font-medium">space-y-4</p>
              <p className="text-xs">항목 1</p>
              <p className="text-xs">항목 2</p>
              <p className="text-xs">항목 3</p>
            </div>
          </div>
        </div>

        {/* 컨테이너 크기 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Container 최대 너비</h3>
          <div className="space-y-2 text-xs text-muted-foreground">
            <p>• max-w-screen-2xl: 1536px (이 페이지의 전체 컨테이너)</p>
            <p>• max-w-3xl: 768px (본문 섹션)</p>
            <p>• max-w-md: 448px (모달, 폼)</p>
          </div>
        </div>

        {/* 접근성 관련 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">접근성 & 포커스</h3>
          <div className="border rounded-lg p-4 space-y-3">
            <button className="px-4 py-2 border rounded-md hover:bg-accent focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring outline-none">
              Tab 키로 포커스 확인
            </button>
            <p className="text-xs text-muted-foreground">
              위의 버튼에 Tab 키로 이동하면 focus ring이 보입니다.
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
