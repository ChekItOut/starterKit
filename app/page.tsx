import Link from "next/link";
import { ArrowRight, Zap, Code, Palette, Moon, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// 기능 아이템 인터페이스
interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

// 기능 목록
const features: FeatureItem[] = [
  {
    title: "⚡ 빠른 성능",
    description: "Next.js 15의 최신 기능으로 빠른 로딩과 최적화된 성능을 제공합니다.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "💻 TypeScript 지원",
    description: "완전한 TypeScript 지원으로 안정적이고 확장 가능한 코드를 작성하세요.",
    icon: <Code className="w-6 h-6" />,
  },
  {
    title: "🎨 Tailwind CSS v4",
    description: "최신 Tailwind CSS v4로 아름다운 UI를 빠르게 구축하세요.",
    icon: <Palette className="w-6 h-6" />,
  },
  {
    title: "🌙 다크모드 지원",
    description: "next-themes를 사용한 완벽한 다크모드 지원.",
    icon: <Moon className="w-6 h-6" />,
  },
  {
    title: "📱 반응형 디자인",
    description: "모든 디바이스에서 완벽하게 동작하는 반응형 레이아웃.",
    icon: <Smartphone className="w-6 h-6" />,
  },
  {
    title: "🎯 shadcn/ui 통합",
    description: "아름답고 접근성이 좋은 UI 컴포넌트 라이브러리 포함.",
    icon: <Zap className="w-6 h-6" />,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero 섹션 */}
      <section className="space-y-8 py-16 md:py-24">
        <div className="container max-w-screen-2xl">
          <div className="flex flex-col gap-4 mx-auto max-w-3xl">
            {/* 소제목 */}
            <div className="flex items-center gap-2 w-fit rounded-full border border-border bg-muted px-4 py-1">
              <span className="text-xs font-semibold text-primary uppercase">
                새로운 시작
              </span>
            </div>

            {/* 제목 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              모던 웹 개발을 시작하세요
            </h1>

            {/* 설명 */}
            <p className="text-lg text-muted-foreground max-w-2xl">
              Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui로 구축된 완벽한
              스타터 킷입니다. 빠르게 시작하고 확장 가능한 웹 애플리케이션을
              개발하세요.
            </p>

            {/* CTA 버튼 */}
            <div className="flex flex-col gap-3 sm:flex-row pt-4">
              <Link href="#features">
                <Button size="lg" className="w-full sm:w-auto">
                  기능 알아보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  문서
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features 섹션 */}
      <section id="features" className="space-y-12 py-16 md:py-24 border-t">
        <div className="container max-w-screen-2xl">
          {/* 섹션 제목 */}
          <div className="mb-12 mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              강력한 기능들
            </h2>
            <p className="text-lg text-muted-foreground">
              모든 것을 갖춘 완벽한 스타터 킷으로 빠르게 시작하세요.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 border border-border hover:border-primary/50 transition-colors"
              >
                <div className="mb-4 text-primary">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="space-y-8 py-16 md:py-24 border-t">
        <div className="container max-w-screen-2xl">
          <div className="rounded-lg border border-border bg-card p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              지금 바로 시작하세요
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              이 스타터 킷을 사용하여 다음 프로젝트를 시작하세요. 모든 준비가
              되어 있습니다.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row justify-center">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg">
                  GitHub에서 보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg">
                  더 알아보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
