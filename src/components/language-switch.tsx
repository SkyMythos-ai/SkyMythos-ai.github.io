"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type SyntheticEvent,
  type ToggleEvent,
} from "react";
import { Check } from "lucide-react";
import { localizeHref, type Locale } from "@/lib/i18n";
import { useLocale } from "./locale-provider";
import styles from "./site-controls.module.css";

function subscribeURL(callback: () => void) {
  let active = true;
  const notify = () => {
    // Next.js App Router 会在 HistoryUpdater 的 useInsertionEffect 内调用 history.pushState，
    // Chromium 的 Navigation API 会同步触发 currententrychange；推迟至微任务避免在 useInsertionEffect 中调度更新。
    queueMicrotask(() => {
      if (active) callback();
    });
  };
  const navigation = (window as Window & { navigation?: EventTarget }).navigation;
  // 同页章节链接可通过history更新，未必触发hashchange。
  navigation?.addEventListener("currententrychange", notify);
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    active = false;
    navigation?.removeEventListener("currententrychange", notify);
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

function supportsAnchorPositioning(): boolean {
  return (
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("position-area", "block-end")
  );
}

function supportsPopover(): boolean {
  return (
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover")
  );
}

function supportsInvokerCommands(): boolean {
  return (
    typeof HTMLButtonElement !== "undefined" &&
    "commandForElement" in HTMLButtonElement.prototype
  );
}

export function LanguageSwitch({
  compact = false,
  onOpenChange,
}: {
  compact?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const locale = useLocale();
  const pathname = usePathname() || "/";
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const triggerId = `lang-trigger-${safeId}`;
  const menuId = `lang-menu-${safeId}`;
  const anchorName = `--lang-anchor-${safeId}`;

  const [open, setOpen] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const enterOnOpenRef = useRef(false);
  const onOpenChangeRef = useRef(onOpenChange);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  }, [onOpenChange]);

  const currentUrl = useSyncExternalStore(
    subscribeURL,
    () =>
      `${window.location.pathname}${window.location.search}${window.location.hash}`,
    () => pathname,
  );

  const enHref = localizeHref(currentUrl, "en");
  const zhHref = localizeHref(currentUrl, "zh");

  const syncDestination = (
    target: Locale,
    event: SyntheticEvent<HTMLAnchorElement>,
  ) => {
    // 同时覆盖不支持Navigation API的浏览器及中键、右键与键盘打开。
    event.currentTarget.href = localizeHref(
      `${window.location.pathname}${window.location.search}${window.location.hash}`,
      target,
    );
  };

  const positionFallbackMenu = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu || supportsAnchorPositioning()) return;

    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const gap = 8;
    const margin = 8;

    let left = triggerRect.right - menuRect.width;
    left = Math.max(
      margin,
      Math.min(left, window.innerWidth - menuRect.width - margin),
    );

    let top = triggerRect.bottom + gap;
    if (
      top + menuRect.height > window.innerHeight - margin &&
      triggerRect.top - gap - menuRect.height >= margin
    ) {
      top = triggerRect.top - gap - menuRect.height;
    }

    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
  }, []);

  const clearFallbackPosition = useCallback(() => {
    const menu = menuRef.current;
    if (!menu) return;
    menu.style.left = "";
    menu.style.top = "";
  }, []);

  const focusFirstItem = useCallback(() => {
    const first = listRef.current?.querySelector<HTMLAnchorElement>("a[href]");
    first?.focus({ preventScroll: true });
  }, []);

  const openMenu = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu) return;

    if (supportsPopover()) {
      if (!menu.matches(":popover-open")) {
        if (supportsInvokerCommands()) {
          trigger.click();
        } else {
          try {
            (
              menu as HTMLDivElement & {
                showPopover: (options?: { source?: HTMLElement }) => void;
              }
            ).showPopover({ source: trigger });
          } catch {
            menu.showPopover();
          }
        }
      }
      return;
    }

    menu.setAttribute("data-open", "true");
    setOpen(true);
    onOpenChangeRef.current?.(true);
    requestAnimationFrame(() => {
      positionFallbackMenu();
      if (enterOnOpenRef.current) {
        enterOnOpenRef.current = false;
        focusFirstItem();
      }
    });
  }, [focusFirstItem, positionFallbackMenu]);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      enterOnOpenRef.current = false;

      if (menu && supportsPopover()) {
        if (menu.matches(":popover-open")) {
          if (restoreFocus) {
            trigger?.focus({ preventScroll: true });
          }
          menu.hidePopover();
        }
        return;
      }

      if (menu) {
        menu.removeAttribute("data-open");
      }
      clearFallbackPosition();
      setOpen(false);
      onOpenChangeRef.current?.(false);
      if (restoreFocus) {
        trigger?.focus({ preventScroll: true });
      }
    },
    [clearFallbackPosition],
  );

  // Fallback for browsers without native focusgroup support.
  useEffect(() => {
    const list = listRef.current;
    if (!list || "focusGroup" in HTMLElement.prototype) return;

    list.setAttribute("role", "menu");
    const items = Array.from(list.querySelectorAll<HTMLAnchorElement>("a"));
    for (const item of items) {
      item.setAttribute("role", "menuitem");
    }

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const enabled = Array.from(
        list.querySelectorAll<HTMLAnchorElement>("a[href]"),
      );
      if (enabled.length === 0) return;

      const current = enabled.indexOf(
        document.activeElement as HTMLAnchorElement,
      );
      let next = 0;
      if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = enabled.length - 1;
      } else if (current < 0) {
        next = event.key === "ArrowUp" ? enabled.length - 1 : 0;
      } else {
        next =
          (current + (event.key === "ArrowUp" ? -1 : 1) + enabled.length) %
          enabled.length;
      }

      event.preventDefault();
      event.stopPropagation();
      enabled[next]?.focus({ preventScroll: true });
    };

    list.addEventListener("keydown", onKeyDown, true);
    return () => {
      list.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  // Dismiss when focus moves outside or viewport changes in non-anchor browsers.
  useEffect(() => {
    if (!open) return;

    const onFocusIn = (event: FocusEvent) => {
      if (
        event.target instanceof Node &&
        hostRef.current &&
        !hostRef.current.contains(event.target)
      ) {
        closeMenu(false);
      }
    };

    const onOutsidePointerDown = (event: globalThis.PointerEvent) => {
      if (supportsPopover()) return;
      if (
        event.target instanceof Node &&
        hostRef.current &&
        !hostRef.current.contains(event.target)
      ) {
        closeMenu(false);
      }
    };

    const onViewportChange = () => {
      positionFallbackMenu();
    };

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("pointerdown", onOutsidePointerDown);
    window.addEventListener("resize", onViewportChange);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("pointerdown", onOutsidePointerDown);
      window.removeEventListener("resize", onViewportChange);
    };
  }, [open, closeMenu, positionFallbackMenu]);

  const handleTriggerPointerDown = () => {
    enterOnOpenRef.current = false;
  };

  const handleTriggerClick = () => {
    if (supportsPopover() && supportsInvokerCommands()) {
      return;
    }
    if (open) {
      closeMenu(false);
    } else {
      openMenu();
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      enterOnOpenRef.current = true;
      if (open) {
        focusFirstItem();
        enterOnOpenRef.current = false;
      } else {
        openMenu();
      }
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      enterOnOpenRef.current = !open;
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      closeMenu(true);
    }
  };

  const handleMenuToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const isOpen = event.newState === "open";
    setOpen(isOpen);
    onOpenChangeRef.current?.(isOpen);

    if (isOpen) {
      positionFallbackMenu();
      if (enterOnOpenRef.current) {
        enterOnOpenRef.current = false;
        focusFirstItem();
      } else if (
        triggerRef.current &&
        document.activeElement !== triggerRef.current
      ) {
        triggerRef.current.focus({ preventScroll: true });
      }
    } else {
      enterOnOpenRef.current = false;
      clearFallbackPosition();
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeMenu(true);
      return;
    }

    if (event.key === "Tab") {
      // Return focus to trigger synchronously without preventDefault so Tab advances naturally from trigger.
      triggerRef.current?.focus({ preventScroll: true });
      closeMenu(false);
    }
  };

  const handleItemPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (document.activeElement !== event.currentTarget) {
      event.currentTarget.focus({ preventScroll: true });
    }
  };

  const handleItemClick = (
    target: Locale,
    event: SyntheticEvent<HTMLAnchorElement>,
  ) => {
    if (target === locale) {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    syncDestination(target, event);
    closeMenu(false);
  };

  const invokerAttrs: Record<string, string> = {
    commandfor: menuId,
    command: "toggle-popover",
  };
  const focusgroupAttrs: Record<string, string> = {
    focusgroup: "menu nomemory",
  };

  const options: readonly {
    locale: Locale;
    label: string;
    href: string;
    hrefLang: string;
  }[] = [
    { locale: "en", label: "English", href: enHref, hrefLang: "en" },
    { locale: "zh", label: "中文", href: zhHref, hrefLang: "zh-CN" },
  ];

  return (
    <div
      ref={hostRef}
      className={styles.languageHost}
      style={{ "--lang-anchor": anchorName } as CSSProperties}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        data-language-trigger=""
        className={
          compact
            ? `${styles.languageTrigger} ${styles.languageTriggerCompact}`
            : styles.languageTrigger
        }
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={
          locale === "zh" ? "选择语言（当前：中文）" : "Select language (current: English)"
        }
        onPointerDown={handleTriggerPointerDown}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        {...invokerAttrs}
      >
        <span>{locale === "zh" ? "中文" : "EN"}</span>
      </button>

      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        data-language-menu=""
        onToggle={handleMenuToggle}
        onKeyDown={handleMenuKeyDown}
      >
        <div
          ref={listRef}
          className={styles.languageList}
          aria-labelledby={triggerId}
          {...focusgroupAttrs}
        >
          {options.map((option) => {
            const active = option.locale === locale;
            return (
              <a
                key={option.locale}
                href={option.href}
                hrefLang={option.hrefLang}
                lang={option.hrefLang}
                className={styles.languageItem}
                data-active={active || undefined}
                aria-current={active ? "page" : undefined}
                onPointerMove={handleItemPointerMove}
                onPointerDown={(e) => syncDestination(option.locale, e)}
                onFocus={(e) => syncDestination(option.locale, e)}
                onContextMenu={(e) => syncDestination(option.locale, e)}
                onAuxClick={(e) => syncDestination(option.locale, e)}
                onClick={(e) => handleItemClick(option.locale, e)}
              >
                <span className={styles.languageCheckSlot} aria-hidden="true">
                  {active && <Check size={15} strokeWidth={2} />}
                </span>
                <span>{option.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
