"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SectionContainer } from "./section-container";

// Dropdown Menu 컴포넌트 테스트 섹션
// 기본 메뉴, 체크박스, 라디오, 구분선, 라벨 검증
export function DropdownTestSection() {
  const [checkboxItems, setCheckboxItems] = useState({
    notify: true,
    marketing: false,
    updates: true,
  });

  const [radioValue, setRadioValue] = useState("compact");

  return (
    <SectionContainer
      title="Dropdown Menu 컴포넌트"
      description="드롭다운 메뉴, 체크박스, 라디오 버튼, 구분선 검증"
    >
      <div className="space-y-8">
        {/* 기본 Dropdown */}
        <div>
          <h3 className="text-sm font-semibold mb-4">기본 Dropdown Menu</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                메뉴 열기
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>작업</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>수정</DropdownMenuItem>
              <DropdownMenuItem>복사</DropdownMenuItem>
              <DropdownMenuItem>삭제</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* 체크박스가 있는 Dropdown */}
        <div>
          <h3 className="text-sm font-semibold mb-4">체크박스 Items</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                알림 설정
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>알림 활성화</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={checkboxItems.notify}
                onCheckedChange={(checked) =>
                  setCheckboxItems({ ...checkboxItems, notify: checked })
                }
              >
                공지 알림
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={checkboxItems.marketing}
                onCheckedChange={(checked) =>
                  setCheckboxItems({ ...checkboxItems, marketing: checked })
                }
              >
                마케팅 이메일
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={checkboxItems.updates}
                onCheckedChange={(checked) =>
                  setCheckboxItems({ ...checkboxItems, updates: checked })
                }
              >
                업데이트 소식
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <p className="text-xs text-muted-foreground mt-2">
            선택됨: {Object.entries(checkboxItems)
              .filter(([, v]) => v)
              .map(([k]) => k)
              .join(", ")}
          </p>
        </div>

        {/* 라디오 그룹이 있는 Dropdown */}
        <div>
          <h3 className="text-sm font-semibold mb-4">라디오 Group</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                뷰 옵션
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>뷰 밀도</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={radioValue}
                onValueChange={setRadioValue}
              >
                <DropdownMenuRadioItem value="compact">
                  압축
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="comfortable">
                  편안함
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="spacious">
                  넓음
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <p className="text-xs text-muted-foreground mt-2">
            현재: {radioValue}
          </p>
        </div>

        {/* 복합 Dropdown */}
        <div>
          <h3 className="text-sm font-semibold mb-4">복합 예제</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 계정 메뉴 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full">
                  계정 메뉴
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>내 계정</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>프로필</DropdownMenuItem>
                <DropdownMenuItem>설정</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>도움말</DropdownMenuItem>
                <DropdownMenuItem>피드백</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>로그아웃</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* 정렬 메뉴 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full">
                  정렬 옵션
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>정렬</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>최신순</DropdownMenuItem>
                <DropdownMenuItem>오래된순</DropdownMenuItem>
                <DropdownMenuItem>이름순</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Dropdown 특성 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Dropdown Menu 특성</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>✓ 클릭 시 메뉴 펼침/닫힘</p>
            <p>✓ 부드러운 애니메이션</p>
            <p>✓ 체크박스 항목 지원</p>
            <p>✓ 라디오 버튼 그룹 지원</p>
            <p>✓ 구분선으로 항목 분류</p>
            <p>✓ 라벨로 섹션 표시</p>
            <p>✓ 키보드 네비게이션 (화살표 키)</p>
            <p>✓ ESC로 메뉴 닫기</p>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
