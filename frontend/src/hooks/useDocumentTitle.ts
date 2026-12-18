import { useEffect } from "react";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Sturdy Alliance` : "Sturdy Alliance | Global Staffing Partner";
  }, [title]);
}
