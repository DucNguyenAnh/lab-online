"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useMagneticHover } from "@/components/sites/lab-online/use-magnetic-hover";

/** A Link with a subtle cursor-follow "magnetic" pull — reserve this for the
 * one or two focal actions per screen (e.g. the primary hero CTAs). */
export function MagneticLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  const { ref, onPointerMove, onPointerLeave } = useMagneticHover<HTMLAnchorElement>(0.2);
  return (
    <Link
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={className}
      {...props}
    >
      {children}
    </Link>
  );
}
