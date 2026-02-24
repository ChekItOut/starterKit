import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import { SectionContainer } from "./section-container";

// Card 컴포넌트 테스트 섹션
// Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter 검증
export function CardTestSection() {
  return (
    <SectionContainer
      title="Card 컴포넌트"
      description="기본 카드, 헤더, 타이틀, 설명, 컨텐츠, 푸터 및 액션 검증"
    >
      <div className="space-y-8">
        {/* 기본 Card */}
        <div>
          <h3 className="text-sm font-semibold mb-4">기본 Card</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle>기본 카드</CardTitle>
                <CardDescription>hover 효과가 있습니다</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  이것은 기본 카드 예제입니다. CardHeader, CardTitle,
                  CardDescription을 포함합니다.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>타이틀만</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  CardDescription이 없는 카드입니다.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>설명이 긴 카드</CardTitle>
                <CardDescription>
                  긴 설명이 있는 카드의 예제입니다. 여러 줄에 걸쳐 표시됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  추가 컨텐츠가 여기에 표시됩니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CardAction 포함 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">CardAction 포함</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>좋아요 기능</CardTitle>
                <CardDescription>오른쪽 상단에 아이콘이 있습니다</CardDescription>
                <CardAction>
                  <Button variant="ghost" size="icon">
                    <Heart className="h-4 w-4" />
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  CardAction으로 우측 상단에 버튼을 배치할 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>액션이 있는 카드</CardTitle>
                <CardDescription>여러 인터랙션 가능</CardDescription>
                <CardAction>
                  <Button variant="outline" size="sm">
                    더보기
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  다양한 액션 버튼을 배치할 수 있습니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CardFooter 포함 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">CardFooter 포함</h3>
          <Card>
            <CardHeader>
              <CardTitle>완전한 카드 예제</CardTitle>
              <CardDescription>헤더, 컨텐츠, 푸터를 모두 포함합니다</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                이것이 기본 카드의 메인 컨텐츠 영역입니다. 텍스트, 이미지,
                폼 등을 포함할 수 있습니다.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">
                취소
              </Button>
              <Button size="sm" className="ml-auto">
                확인
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* 반응형 그리드 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">반응형 그리드</h3>
          <p className="text-xs text-muted-foreground mb-4">
            브라우저 크기를 변경하면 그리드 열 수가 변합니다 (1 → 2 → 3)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <Card key={num}>
                <CardHeader>
                  <CardTitle>카드 {num}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    반응형 그리드 테스트 {num}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
