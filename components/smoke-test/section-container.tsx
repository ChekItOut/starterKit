// 공통 섹션 컨테이너 컴포넌트
// 모든 테스트 섹션에서 재사용되며, 일관된 스타일과 구조를 제공합니다

interface SectionContainerProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function SectionContainer({
  title,
  description,
  children,
}: SectionContainerProps) {
  return (
    <section className="space-y-6 py-8 border-b last:border-b-0">
      {/* 섹션 헤더 */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>

      {/* 섹션 컨텐츠 */}
      <div className="rounded-lg border border-border bg-card/50 p-6">
        {children}
      </div>
    </section>
  );
}
