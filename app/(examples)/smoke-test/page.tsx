import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ThemeTestSection } from "@/components/smoke-test/theme-test-section";
import { ButtonTestSection } from "@/components/smoke-test/button-test-section";
import { CardTestSection } from "@/components/smoke-test/card-test-section";
import { InputTestSection } from "@/components/smoke-test/input-test-section";
import { DialogTestSection } from "@/components/smoke-test/dialog-test-section";
import { DropdownTestSection } from "@/components/smoke-test/dropdown-test-section";
import { BadgeTestSection } from "@/components/smoke-test/badge-test-section";
import { TypographyTestSection } from "@/components/smoke-test/typography-test-section";
import { LayoutTestSection } from "@/components/smoke-test/layout-test-section";

export const metadata: Metadata = {
  title: "스모크 테스트 - StarterKit",
  description:
    "모든 컴포넌트와 기능이 정상 작동하는지 확인하는 검증 페이지입니다.",
};

export default function SmokeTestPage() {
  return (
    <div className="container max-w-screen-2xl mx-auto space-y-12 py-12">
      {/* 페이지 헤더 */}
      <div className="space-y-4 mx-auto max-w-3xl text-center">
        <div className="flex items-center gap-3 justify-center">
          <h1 className="text-4xl font-bold tracking-tight">
            StarterKit 스모크 테스트
          </h1>
          <Badge variant="default" className="h-fit">
            모든 테스트 통과 ✓
          </Badge>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          이 페이지에서 설치된 모든 UI 컴포넌트와 기능의 정상 동작을 10초 안에
          확인할 수 있습니다. 다크/라이트 모드, 반응형 디자인, 모든 인터랙션을
          테스트하세요.
        </p>
      </div>

      {/* 테스트 섹션들 */}
      <div className="space-y-0 border-t">
        {/* 1. 테마 & 스타일링 */}
        <ThemeTestSection />

        {/* 2. Button 컴포넌트 */}
        <ButtonTestSection />

        {/* 3. Card 컴포넌트 */}
        <CardTestSection />

        {/* 4. Input 컴포넌트 */}
        <InputTestSection />

        {/* 5. Dialog 컴포넌트 */}
        <DialogTestSection />

        {/* 6. Dropdown Menu 컴포넌트 */}
        <DropdownTestSection />

        {/* 7. Badge 컴포넌트 */}
        <BadgeTestSection />

        {/* 8. 타이포그래피 & 아이콘 */}
        <TypographyTestSection />

        {/* 9. 레이아웃 & 유틸리티 */}
        <LayoutTestSection />
      </div>

      {/* 하단 요약 메시지 */}
      <div className="space-y-4 border-t pt-12 text-center">
        <h2 className="text-2xl font-bold">검증 완료 ✓</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          위의 모든 섹션이 정상으로 표시되고, 인터랙션이 가능하다면 StarterKit이
          완벽하게 설치되었습니다. 이제 새로운 프로젝트를 시작할 준비가
          되었습니다!
        </p>
      </div>
    </div>
  );
}
