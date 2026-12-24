"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, type ComponentProps, type ReactNode } from "react";

/** Path-prefix match. "/" only matches the homepage. */
export function isActivePath(pathname: string, match: string) {
  if (match === "/") return pathname === "/";
  return pathname === match || pathname.startsWith(`${match}/`);
}

type ActiveLinkProps = Omit<ComponentProps<typeof Link>, "children"> & {
  /** Path prefix that marks the link active. Defaults to href. */
  match?: string;
  children: ReactNode | ((active: boolean) => ReactNode);
};

function render(children: ActiveLinkProps["children"], active: boolean) {
  return typeof children === "function" ? children(active) : children;
}

function Aware({ match, href, children, ...rest }: ActiveLinkProps) {
  const pathname = usePathname();
  const active = isActivePath(pathname, match ?? String(href));
  return (
    <Link {...rest} href={href} aria-current={active ? "page" : undefined} data-active={active || undefined}>
      {render(children, active)}
    </Link>
  );
}

/**
 * Link that knows whether it points at the current page. Reading the
 * pathname is isolated in a Suspense leaf so routes stay prerenderable.
 */
export function ActiveLink(props: ActiveLinkProps) {
  const { match: _match, children, ...rest } = props;
  void _match;
  return (
    <Suspense fallback={<Link {...rest}>{render(children, false)}</Link>}>
      <Aware {...props} />
    </Suspense>
  );
}

function ActiveWatcher({ match, children }: { match: string; children: (active: boolean) => ReactNode }) {
  return <>{children(isActivePath(usePathname(), match))}</>;
}

/** Render-prop variant for non-link triggers such as mega menu buttons. */
export function WhenActive({ match, children }: { match: string; children: (active: boolean) => ReactNode }) {
  return (
    <Suspense fallback={children(false)}>
      <ActiveWatcher match={match}>{children}</ActiveWatcher>
    </Suspense>
  );
}

function Watcher({ onChange }: { onChange: () => void }) {
  const pathname = usePathname();
  const first = useRef(true);
  const callback = useRef(onChange);
  useEffect(() => {
    callback.current = onChange;
  });
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    callback.current();
  }, [pathname]);
  return null;
}

/** Calls `onChange` after client-side navigation, e.g. to close menus. */
export function RouteChangeListener({ onChange }: { onChange: () => void }) {
  return (
    <Suspense fallback={null}>
      <Watcher onChange={onChange} />
    </Suspense>
  );
}
