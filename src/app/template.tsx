import type { ReactNode } from "react";

import { PageTransition } from "@/components/layout/PageTransition";

type TemplateProps = {
  children: ReactNode;
};

export default function Template({ children }: TemplateProps) {
  return <PageTransition>{children}</PageTransition>;
}
