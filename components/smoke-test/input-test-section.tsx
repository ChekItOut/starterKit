"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { SectionContainer } from "./section-container";

// Input 컴포넌트 테스트 섹션
// 다양한 input type, state, 반응성 검증
export function InputTestSection() {
  const [textValue, setTextValue] = useState("입력 가능한 텍스트");
  const [emailValue, setEmailValue] = useState("example@test.com");
  const [numberValue, setNumberValue] = useState("42");

  return (
    <SectionContainer
      title="Input 컴포넌트"
      description="텍스트, 이메일, 비밀번호, 숫자 등 다양한 input type 검증"
    >
      <div className="space-y-8">
        {/* 기본 Input Types */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Input Types</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 텍스트 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">텍스트</label>
              <Input
                type="text"
                placeholder="텍스트 입력"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
              />
            </div>

            {/* 이메일 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">이메일</label>
              <Input
                type="email"
                placeholder="example@test.com"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
              />
            </div>

            {/* 비밀번호 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">비밀번호</label>
              <Input type="password" placeholder="비밀번호 입력" />
            </div>

            {/* 숫자 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">숫자</label>
              <Input
                type="number"
                placeholder="숫자 입력"
                value={numberValue}
                onChange={(e) => setNumberValue(e.target.value)}
              />
            </div>

            {/* URL */}
            <div className="space-y-2">
              <label className="text-sm font-medium">URL</label>
              <Input
                type="url"
                placeholder="https://example.com"
              />
            </div>

            {/* 검색 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">검색</label>
              <Input type="search" placeholder="검색어 입력" />
            </div>
          </div>
        </div>

        {/* State 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">State</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 정상 상태 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">정상</label>
              <Input placeholder="입력 가능" />
            </div>

            {/* 비활성화 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">비활성화</label>
              <Input placeholder="입력 불가" disabled />
            </div>

            {/* Invalid 상태 */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Invalid</label>
              <Input
                placeholder="오류 상태"
                aria-invalid="true"
              />
            </div>
          </div>
        </div>

        {/* Placeholder 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">Placeholder</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="이것은 placeholder입니다" />
            <Input placeholder="다른 placeholder입니다" type="email" />
          </div>
        </div>

        {/* 모양 검증 */}
        <div>
          <h3 className="text-sm font-semibold mb-4">외양</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                focus 시 ring과 border 변화 확인
              </p>
              <Input
                placeholder="포커스를 주면 테두리와 ring이 나타납니다"
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                텍스트 입력 시 실시간 업데이트
              </p>
              <Input
                placeholder="입력하면서 위의 값이 업데이트됩니다"
                value={textValue}
                onChange={(e) => setTextValue(e.target.value)}
              />
              <p className="text-xs text-muted-foreground mt-2">
                현재 값: {textValue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
