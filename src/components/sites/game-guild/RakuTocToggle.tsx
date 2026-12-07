"use client";

import { useEffect } from "react";

/** 静的に埋め込んだポケらく型目次の [非表示/表示] を動かす */
export function RakuTocToggle() {
  useEffect(() => {
    const root = document.getElementById("toc_container");
    if (!root) return;
    const list = root.querySelector<HTMLElement>(".toc_list");
    const link = root.querySelector<HTMLAnchorElement>(".toc_toggle a");
    if (!list || !link) return;

    const onClick = (e: MouseEvent) => {
      e.preventDefault();
      const hidden = list.style.display === "none";
      list.style.display = hidden ? "" : "none";
      link.textContent = hidden ? "非表示" : "表示";
    };

    link.addEventListener("click", onClick);
    return () => link.removeEventListener("click", onClick);
  }, []);

  return null;
}
