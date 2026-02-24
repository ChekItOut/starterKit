"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "./section-container";

// 테마 & 스타일링 테스트 섹션
// 테마 전환, 색상 팔레트, 반응형 그리드를 검증합니다
export function ThemeTestSection() {
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  // 하이드레이션 오류 방지
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  // 색상 팔레트
  const colorPalette = [
    { name: "Primary", class: "bg-primary", textClass: "text-primary" },
    {
      name: "Primary Foreground",
      class: "bg-primary-foreground",
      textClass: "text-primary-foreground",
    },
    { name: "Secondary", class: "bg-secondary", textClass: "text-secondary" },
    { name: "Accent", class: "bg-accent", textClass: "text-accent" },
    {
      name: "Destructive",
      class: "bg-destructive",
      textClass: "text-destructive",
    },
    { name: "Muted", class: "bg-muted", textClass: "text-muted" },
    { name: "Border", class: "bg-border", textClass: "text-border" },
    { name: "Background", class: "bg-background", textClass: "text-background" },
    { name: "Foreground", class: "bg-foreground", textClass: "text-foreground" },
  ];

  return (
    <SectionContainer
      title="테마 & 스타일링"
      description="다크/라이트 모드 전환 및 색상 팔레트 검증"
    >
      <div className="space-y-8">
        {/* 테마 전환 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">테마 전환</h3>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              onClick={() => setTheme("light")}
              size="sm"
            >
              ☀️ 라이트
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              onClick={() => setTheme("dark")}
              size="sm"
            >
              🌙 다크
            </Button>
            <Button
              variant={theme === "system" ? "default" : "outline"}
              onClick={() => setTheme("system")}
              size="sm"
            >
              🖥️ 시스템
            </Button>
            <span className="text-sm text-muted-foreground self-center">
              현재: {theme}
            </span>
          </div>
        </div>

        {/* 색상 팔레트 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">색상 팔레트</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {colorPalette.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className={`${color.class} h-20 rounded-lg border`} />
                <p className="text-xs font-medium">{color.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 배경색 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">배경색 & 전경색</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-background border rounded-lg p-4">
              <p className="text-foreground">Background + Foreground</p>
            </div>
            <div className="bg-card border rounded-lg p-4">
              <p className="text-card-foreground">Card + Card Foreground</p>
            </div>
            <div className="bg-muted border rounded-lg p-4">
              <p className="text-muted-foreground">Muted + Muted Foreground</p>
            </div>
            <div className="bg-input border rounded-lg p-4">
              <p className="text-foreground">Input Background</p>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
