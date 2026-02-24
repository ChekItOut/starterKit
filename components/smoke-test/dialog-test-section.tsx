"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SectionContainer } from "./section-container";

// Dialog 컴포넌트 테스트 섹션
// 기본 Dialog, 헤더, 타이틀, 설명, 푸터 검증
export function DialogTestSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <SectionContainer
      title="Dialog 컴포넌트"
      description="모달 대화상자, 애니메이션, 열기/닫기 상호작용 검증"
    >
      <div className="space-y-8">
        {/* 기본 Dialog */}
        <div>
          <h3 className="text-sm font-semibold mb-4">기본 Dialog</h3>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button>Dialog 열기</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog 제목</DialogTitle>
                <DialogDescription>
                  이것은 기본 대화상자입니다. 닫기 버튼을 클릭하거나 바깥쪽을
                  클릭하면 닫힙니다.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground">
                  Dialog 컨텐츠가 여기에 표시됩니다.
                </p>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                >
                  닫기
                </Button>
                <Button onClick={() => setIsOpen(false)}>
                  확인
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* 확인 Dialog */}
        <div>
          <h3 className="text-sm font-semibold mb-4">확인 Dialog</h3>
          <Dialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive">위험한 작업 확인</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>정말 삭제하시겠습니까?</DialogTitle>
                <DialogDescription>
                  이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsConfirmOpen(false)}
                >
                  취소
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => setIsConfirmOpen(false)}
                >
                  삭제
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* 여러 Dialog */}
        <div>
          <h3 className="text-sm font-semibold mb-4">여러 Dialog 예제</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["정보", "경고", "성공", "오류"].map((type) => (
              <Dialog key={type}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    {type} Dialog
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{type} 메시지</DialogTitle>
                    <DialogDescription>
                      {type}성 Dialog의 예제입니다.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-sm text-muted-foreground">
                      이것은 {type} 대화상자의 컨텐츠입니다.
                    </p>
                  </div>
                  <DialogFooter>
                    <DialogTrigger asChild>
                      <Button>닫기</Button>
                    </DialogTrigger>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>

        {/* Dialog 특성 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Dialog 특성</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>✓ 클릭 시 Dialog 열림/닫힘</p>
            <p>✓ 부드러운 애니메이션 (fade-in, zoom-in)</p>
            <p>✓ ESC 키로 닫기 (Radix UI)</p>
            <p>✓ 바깥쪽 클릭으로 닫기</p>
            <p>✓ 접근성: ARIA 속성 지원</p>
            <p>✓ z-index 관리 (포탈 사용)</p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
