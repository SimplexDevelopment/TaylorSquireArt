import { Link } from "react-router-dom";
import type { PropsWithChildren } from "react";

type LayoutProps = PropsWithChildren<{
  currentPath: string;
}>;

export function Layout({ currentPath, children }: LayoutProps) {
  return (
    <div className="site-shell">
      <header className="top-bar">
        <Link className="brand" to="/">
          <span className="brand-main">Taylor Squire Art</span>
          <span className="brand-sub">Original Works</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="nav-list">
            <li>
              <Link className={currentPath === "/" ? "active" : ""} to="/">
                Home
              </Link>
            </li>
            <li>
              <Link
                className={currentPath === "/gallery" ? "active" : ""}
                to="/gallery"
              >
                Gallery
              </Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <p>Copyright Taylor Squire Art. All rights reserved.</p>
      </footer>
    </div>
  );
}
