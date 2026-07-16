export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">SPORTO</p>
        <p className="mt-1">
          본 사이트는 개인 학습 및 UI 검증을 위한 데모 프로젝트입니다. 실제 배당,
          결제, 베팅은 이루어지지 않으며 모든 데이터는 mock 데이터입니다.
        </p>
        <p className="mt-3 text-xs">
          &copy; {new Date().getFullYear()} sporto-frontend. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
