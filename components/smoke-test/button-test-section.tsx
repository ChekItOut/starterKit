import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "./section-container";

// Button 컴포넌트 테스트 섹션
// 모든 variant, size, state를 검증합니다
export function ButtonTestSection() {
  const variants = [
    "default",
    "destructive",
    "outline",
    "secondary",
    "ghost",
    "link",
  ] as const;

  const sizes = ["xs", "sm", "default", "lg"] as const;

  return (
    <SectionContainer
      title="Button 컴포넌트"
      description="모든 variant, size, state 및 icon 조합 검증"
    >
      <div className="space-y-8">
        {/* Variant 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-3">Variant</h3>
          <div className="flex gap-2 flex-wrap">
            {variants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
        </div>

        {/* Size 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-3">Size</h3>
          <div className="flex gap-2 flex-wrap items-center">
            {sizes.map((size) => (
              <Button key={size} size={size} variant="default">
                {size}
              </Button>
            ))}
          </div>
        </div>

        {/* State 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-3">State</h3>
          <div className="flex gap-2 flex-wrap">
            <Button variant="default">활성화</Button>
            <Button variant="default" disabled>
              비활성화
            </Button>
            <Button variant="outline">Hover 효과 확인</Button>
          </div>
        </div>

        {/* Icon 포함 */}
        <div>
          <h3 className="text-sm font-semibold mb-3">With Icons</h3>
          <div className="flex gap-2 flex-wrap">
            <Button>
              <Check className="h-4 w-4" />
              확인
            </Button>
            <Button>
              계속
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="destructive">
              <X className="h-4 w-4" />
              삭제
            </Button>
            <Button variant="outline">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 조합 테스트 */}
        <div>
          <h3 className="text-sm font-semibold mb-3">조합 예제</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Primary + Large
              </p>
              <Button size="lg" className="w-full">
                가입하기
              </Button>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Secondary + Medium
              </p>
              <Button variant="secondary" className="w-full">
                자세히 보기
              </Button>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Destructive + Small
              </p>
              <Button variant="destructive" size="sm" className="w-full">
                삭제
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
