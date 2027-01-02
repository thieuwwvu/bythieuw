import { ButtonLink } from "@/components/button-link";
import { Wordmark } from "@/components/wordmark";

/** Chỉ hiện khi JavaScript tắt, vì script trong layout đã chuyển trang. */
export default function RootPage() {
  return (
    <main className="container-page grid min-h-dvh max-w-[520px] content-center gap-6">
      <h1>
        <Wordmark />
      </h1>
      <div className="flex gap-3">
        <ButtonLink href="/vi" variant="secondary" className="flex-1">
          Tiếng Việt
        </ButtonLink>
        <ButtonLink href="/en" variant="secondary" className="flex-1">
          <span lang="en">English</span>
        </ButtonLink>
      </div>
    </main>
  );
}
