import { CheckCircle, AlertCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionContainer } from "./section-container";

// Badge 컴포넌트 테스트 섹션
// 모든 variant와 icon 조합 검증
export function BadgeTestSection() {
  const variants = [
    "default",
    "secondary",
    "destructive",
    "outline",
    "ghost",
    "link",
  ] as const;

  return (
    <SectionContainer
      title="Badge 컴포넌트"
      description="모든 variant와 icon 조합 검증"
    >
      <div className="space-y-8">
        {/* Variant 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Variant</h3>
          <div className="flex gap-2 flex-wrap">
            {variants.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </div>
        </div>

        {/* Icon 포함 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">With Icons</h3>
          <div className="space-y-4">
            {/* 성공 */}
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-muted-foreground">
                성공 상태
              </h4>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="default">
                  <CheckCircle className="w-3 h-3" />
                  완료
                </Badge>
                <Badge variant="outline">
                  <CheckCircle className="w-3 h-3" />
                  확인됨
                </Badge>
                <Badge variant="secondary">
                  <CheckCircle className="w-3 h-3" />
                  성공
                </Badge>
              </div>
            </div>

            {/* 경고 */}
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-muted-foreground">
                경고 상태
              </h4>
              <div className="flex gap-2 flex-wrap">
                <Badge>
                  <AlertCircle className="w-3 h-3" />
                  주의
                </Badge>
                <Badge variant="secondary">
                  <AlertCircle className="w-3 h-3" />
                  보류 중
                </Badge>
                <Badge variant="outline">
                  <AlertCircle className="w-3 h-3" />
                  검토 필요
                </Badge>
              </div>
            </div>

            {/* 오류 */}
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-muted-foreground">
                오류 상태
              </h4>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="destructive">
                  <XCircle className="w-3 h-3" />
                  오류
                </Badge>
                <Badge variant="destructive">
                  <XCircle className="w-3 h-3" />
                  실패
                </Badge>
                <Badge>
                  <XCircle className="w-3 h-3" />
                  취소됨
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* 사용 예제 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">실제 사용 예제</h3>
          <div className="space-y-4">
            {/* 상태 배지 */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">
                작업 상태
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="default">활성</Badge>
                <Badge variant="secondary">진행 중</Badge>
                <Badge variant="outline">대기 중</Badge>
                <Badge variant="destructive">중단됨</Badge>
              </div>
            </div>

            {/* 카테고리 배지 */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">
                카테고리
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge>React</Badge>
                <Badge>Next.js</Badge>
                <Badge>TailwindCSS</Badge>
                <Badge>TypeScript</Badge>
              </div>
            </div>

            {/* 우선순위 배지 */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">
                우선순위
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="destructive">높음</Badge>
                <Badge variant="default">중간</Badge>
                <Badge variant="secondary">낮음</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Badge 특성 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Badge 특성</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>✓ 6가지 variant: default, secondary, destructive, outline, ghost, link</p>
            <p>✓ Icon 포함 가능</p>
            <p>✓ 컴팩트한 크기 (inline-flex, px-2 py-0.5)</p>
            <p>✓ 동적 상태 표시</p>
            <p>✓ 반응형 gap 처리</p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
