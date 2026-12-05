import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

export function SmartLink({ href, ...props }: Props) {
  if (href.startsWith("/") && !href.endsWith(".pdf")) return <Link href={href} {...props} />;
  const external = href.startsWith("http") || href.endsWith(".pdf");
  return <a href={href} {...(external && { target: "_blank", rel: "noopener" })} {...props} />;
}
