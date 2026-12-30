"use client";
import { useEffect, useRef } from "react";

export function Interactions() {
  const layer = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const highlight = layer.current!,
      dialog = viewer.current!,
      root = highlight.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController(),
      options = { signal: controller.signal };
    let current: HTMLElement | null = null;
    function hide() {
      highlight.style.opacity = "0";
      current = null;
    }
    function point(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("a.entry")
          : null;
      if (!target) {
        hide();
        return;
      }
      if (target === current) return;
      const box = target.getBoundingClientRect(),
        parent = root.getBoundingClientRect();
      const slide = current && current.parentElement === target.parentElement;
      highlight.style.transition = slide
        ? "transform 185ms cubic-bezier(.2,.8,.2,1), height 185ms ease, opacity 120ms"
        : "opacity 120ms";
      Object.assign(highlight.style, {
        height: box.height + "px",
        width: box.width + "px",
        transform:
          "translate(" +
          (box.left - parent.left) +
          "px," +
          (box.top - parent.top) +
          "px)",
        opacity: "1",
      });
      current = target;
    }
    root.dataset.enhanced = "true";
    root.addEventListener("pointerover", point, options);
    root.addEventListener("pointerleave", hide, options);
    root.addEventListener("click", hide, options);
    window.addEventListener("resize", hide, options);
    window.addEventListener("scroll", hide, options);
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Tab") hide();
        if (
          e.key !== "/" ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.isComposing ||
          dialog.open ||
          (e.target instanceof HTMLElement &&
            e.target.closest("input,textarea,select,[contenteditable]"))
        )
          return;
        const search = root.querySelector<HTMLInputElement>("#post-search");
        if (search) {
          e.preventDefault();
          search.focus();
        }
      },
      options,
    );
    const images = root.querySelectorAll<HTMLImageElement>(
      ".markdown-content img,figure img",
    );
    images.forEach((img) => {
      if (img.closest("a,button")) return;
      img.dataset.zoom = "true";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", (img.alt || "이미지") + " 확대");
      function open() {
        const expanded = dialog.querySelector("img")!;
        expanded.src = img.currentSrc || img.src;
        expanded.alt = img.alt;
        dialog.showModal();
      }
      img.addEventListener("click", open, options);
      img.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        },
        options,
      );
    });
    return () => {
      controller.abort();
      delete root.dataset.enhanced;
    };
  }, []);
  return (
    <>
      <div className="entryHover" ref={layer} aria-hidden="true" />
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="이미지 확대"
        onClick={() => viewer.current?.close()}
      >
        <button type="button">닫기</button>
        {/* The image source is the current responsive image selected by the browser. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" />
      </dialog>
    </>
  );
}
