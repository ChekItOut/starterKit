import {
  Heart,
  Star,
  AlertCircle,
  CheckCircle,
  Info,
  Zap,
  Code,
  Palette,
} from "lucide-react";
import { SectionContainer } from "./section-container";

// 타이포그래피 & 아이콘 테스트 섹션
// 다양한 텍스트 스타일과 lucide-react 아이콘 검증
export function TypographyTestSection() {
  return (
    <SectionContainer
      title="타이포그래피 & 아이콘"
      description="텍스트 스타일 계층 구조 및 lucide-react 아이콘 검증"
    >
      <div className="space-y-8">
        {/* Heading 스타일 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Heading 스타일</h3>
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                Heading 1 - 4xl font-bold
              </h1>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Heading 2 - 3xl font-bold
              </h2>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">
                Heading 3 - 2xl font-bold
              </h3>
            </div>
            <div>
              <h4 className="text-xl font-semibold tracking-tight">
                Heading 4 - xl font-semibold
              </h4>
            </div>
            <div>
              <h5 className="text-lg font-semibold">
                Heading 5 - lg font-semibold
              </h5>
            </div>
          </div>
        </div>

        {/* Body Text */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Body Text</h3>
          <div className="space-y-4">
            <div>
              <p className="text-base">
                Regular text - 기본 본문 텍스트입니다. 일반적인 단락에 사용됩니다.
              </p>
            </div>
            <div>
              <p className="text-sm">Small text - 작은 텍스트입니다.</p>
            </div>
            <div>
              <p className="text-xs">Extra small text - 매우 작은 텍스트입니다.</p>
            </div>
            <div>
              <p className="text-muted-foreground">
                Muted text - 음소거된 텍스트로 보조 정보를 표시합니다.
              </p>
            </div>
            <div>
              <p className="text-foreground font-semibold">
                Semibold text - 굵은 텍스트입니다.
              </p>
            </div>
            <div>
              <p className="text-foreground font-bold">
                Bold text - 매우 굵은 텍스트입니다.
              </p>
            </div>
          </div>
        </div>

        {/* Monospace Text */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Monospace (Geist Mono)</h3>
          <div className="space-y-3 bg-muted p-4 rounded-lg font-mono text-sm">
            <code className="block">function HelloWorld() {"{"}{"}"}</code>
            <code className="block">
              const greeting = &quot;Hello, StarterKit!&quot;
            </code>
            <code className="block">npm run dev</code>
          </div>
        </div>

        {/* lucide-react 아이콘 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">
            lucide-react 아이콘 샘플
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { Icon: Heart, name: "Heart" },
              { Icon: Star, name: "Star" },
              { Icon: AlertCircle, name: "AlertCircle" },
              { Icon: CheckCircle, name: "CheckCircle" },
              { Icon: Info, name: "Info" },
              { Icon: Zap, name: "Zap" },
              { Icon: Code, name: "Code" },
              { Icon: Palette, name: "Palette" },
            ].map(({ Icon, name }) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <Icon className="w-8 h-8 text-primary" />
                <span className="text-xs text-muted-foreground text-center">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 아이콘 사이즈 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">아이콘 사이즈</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Star className="w-4 h-4" />
              <span className="text-xs">sm (4x4)</span>
            </div>
            <div className="flex items-center gap-4">
              <Star className="w-6 h-6" />
              <span className="text-xs">default (6x6)</span>
            </div>
            <div className="flex items-center gap-4">
              <Star className="w-8 h-8" />
              <span className="text-xs">lg (8x8)</span>
            </div>
            <div className="flex items-center gap-4">
              <Star className="w-12 h-12" />
              <span className="text-xs">xl (12x12)</span>
            </div>
          </div>
        </div>

        {/* 텍스트 정렬 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">텍스트 정렬</h3>
          <div className="space-y-4">
            <div>
              <p className="text-left border border-border rounded p-3 bg-muted/50">
                좌측 정렬 - text-left
              </p>
            </div>
            <div>
              <p className="text-center border border-border rounded p-3 bg-muted/50">
                중앙 정렬 - text-center
              </p>
            </div>
            <div>
              <p className="text-right border border-border rounded p-3 bg-muted/50">
                우측 정렬 - text-right
              </p>
            </div>
          </div>
        </div>

        {/* 텍스트 데코레이션 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">텍스트 데코레이션</h3>
          <div className="space-y-2">
            <p>
              <span className="underline">밑줄 텍스트</span> - underline
            </p>
            <p>
              <span className="line-through">취소선 텍스트</span> - line-through
            </p>
            <p>
              <span className="italic">기울임꼴 텍스트</span> - italic
            </p>
            <p>
              <span className="uppercase">대문자 텍스트</span> - uppercase
            </p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
