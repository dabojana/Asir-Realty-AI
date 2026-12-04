import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useState } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function Link({ href, children, ...props }: LinkProps) {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

export function useLocation() {
  const [location, setLocation] = useState("/");
  return [location, setLocation] as const;
}
