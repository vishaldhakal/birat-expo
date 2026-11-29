import type { ReactNode } from "react";
import "./faq.css";

export default function FaqLayout({ children }: { children: ReactNode }) {
  return <div className="faq-guide">{children}</div>;
}
