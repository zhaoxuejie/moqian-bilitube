"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * 百度统计（hm.baidu.com）。
 *
 * 1. 只认正式域名：本机 dev、`out/` 本地预览、`*.pages.dev` 预览都不打点，
 *    否则开发和预览流量会混进报表。
 * 2. 手动注入而不是 next/script：注入与否取决于 `location.hostname`，这个判断只在浏览器里成立；
 *    写死在 JSX 里会让本地也发请求。
 * 3. App Router 是客户端跳转，hm.js 只在整页加载时自动记一次 PV —— 首页点进详情页不会自己计数，
 *    所以用 usePathname 手动补 `_trackPageview`；首次跳过，避免和自动上报重复。
 */

declare global {
  interface Window {
    _hmt?: unknown[][];
  }
}

const SCRIPT_ID = "baidu-tongji";

/** 正式域名（含裸域）才上报；SITE.url 留空或仍是 localhost 时返回空数组，即永不上报。 */
function reportHosts(): string[] {
  try {
    const { hostname } = new URL(SITE.url || "http://localhost");
    if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") return [];
    return [hostname, hostname.replace(/^www\./, "")];
  } catch {
    return [];
  }
}

function injectScript(id: string) {
  if (document.getElementById(SCRIPT_ID)) return;
  window._hmt = window._hmt || [];
  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.async = true;
  script.src = `https://hm.baidu.com/hm.js?${id}`;
  document.head.appendChild(script);
}

export default function Tongji() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  const [injected, setInjected] = useState(false);
  const [tracked, setTracked] = useState(0);

  useEffect(() => {
    if (!SITE.tongjiId) return;
    if (!reportHosts().includes(window.location.hostname)) return;
    injectScript(SITE.tongjiId);
    setInjected(true);
  }, []);

  useEffect(() => {
    if (!SITE.tongjiId) return;
    // 首屏 PV 由 hm.js 自己上报，这里只补客户端路由切换
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const queue = window._hmt || [];
    queue.push(["_trackPageview", `${pathname}${window.location.search}`]);
    window._hmt = queue;
    setTracked((count) => count + 1);
  }, [pathname]);

  if (!SITE.tongjiId) return null;

  /**
   * dev 专用角标：正式构建里 NODE_ENV 是 production，这段永远不渲染、也不进 HTML。
   * 用来人工确认「脚本注入时机」与「路由补点是否触发」——线上看不见它。
   */
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        right: 12,
        bottom: 12,
        zIndex: 60,
        padding: "6px 10px",
        border: "1px solid currentColor",
        borderRadius: 4,
        background: "rgba(255, 255, 255, 0.92)",
        color: "#2f7a55",
        font: "11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace",
        pointerEvents: "none",
      }}
    >
      百度统计 · {injected ? "已注入" : "未注入（非正式域名）"} · 路由补点 ×{tracked}
    </div>
  );
}
