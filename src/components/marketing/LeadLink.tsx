"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

import { trackLeadEvent, type LeadEventName } from "@/lib/analytics";

type LeadLinkProps = ComponentPropsWithoutRef<"a"> & {
  eventName: LeadEventName;
  eventLocation: string;
};

export function LeadLink({ eventLocation, eventName, href, onClick, ...props }: LeadLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (!event.defaultPrevented) {
      trackLeadEvent(eventName, eventLocation, typeof href === "string" ? href : undefined);
    }
  };

  return <a {...props} href={href} onClick={handleClick} />;
}
