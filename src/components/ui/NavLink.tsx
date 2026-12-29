"use client";

import Link, { type LinkProps } from "@mui/material/Link";
import NextLink from "next/link";

type NavLinkProps = LinkProps & {
  href: string;
};

export function NavLink({ href, ...props }: NavLinkProps) {
  return <Link component={NextLink} href={href} {...props} />;
}
