import { Logo } from "./Logo";

/** Same size as the header, so nothing jumps while the real header streams in. */
export function HeaderPlaceholder() {
  return (
    <div aria-hidden>
      <div className="h-10 bg-forest" />
      <div className="border-b border-transparent bg-paper/80">
        <div className="container-x flex h-[4.5rem] items-center">
          <Logo />
        </div>
      </div>
    </div>
  );
}
