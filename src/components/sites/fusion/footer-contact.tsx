"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Check, Copy, Mail, QrCode, X } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { localizeHref } from "@/lib/i18n";
import styles from "./site.module.css";

const CONTACT_DISCORD_URL = "https://discord.gg/4wza2cWFA";
const CONTACT_X_URL = "https://x.com/skymythos";
const CONTACT_X_HANDLE = "@skymythos";
const CONTACT_EMAIL = "support@skymythos.ai";

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.("overlay", "auto")) && canTransitionDisplay();
}

async function closeTopLayer(dialog: HTMLDialogElement | null): Promise<void> {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    if (dialog.hasAttribute("data-closing")) return;
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((animation) => animation.finished)),
        new Promise<void>((resolve) => {
          setTimeout(resolve, 400);
        }),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  if (dialog.open) {
    dialog.close();
  }
}

function DiscordIcon() {
  return (
    <svg
      width={15}
      height={15}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

function XBrandIcon() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function WeChatIcon() {
  return (
    <svg
      width={15}
      height={15}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348ZM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18Zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18Zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03Zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982Zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982Z" />
    </svg>
  );
}

export function FooterContactColumn() {
  const locale = useLocale();
  const t = (en: string, zh: string) => (locale === "en" ? en : zh);
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.setAttribute("closedby", "any");

    const onCancel = (e: Event) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        void closeTopLayer(dialog);
      }
    };
    dialog.addEventListener("cancel", onCancel);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("cancel", onCancel);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = dialog.open && isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && dialog.open && isOutside(e)) {
        void closeTopLayer(dialog);
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        setCopied(true);
        if (copyTimerRef.current) {
          clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = setTimeout(() => {
          setCopied(false);
        }, 2000);
      }
    } catch {
      /* Ignore clipboard permission errors in restricted contexts. */
    }
  };

  return (
    <div>
      <h3>{t("Contact Us", "联系我们")}</h3>

      <Link href={localizeHref("/poc", locale)} className={styles.footerContactLink}>
        <Calendar size={14} strokeWidth={1.75} aria-hidden="true" />
        <span>{t("Book a Demo", "预约演示")}</span>
        <ArrowRight size={12} aria-hidden="true" />
      </Link>

      <a
        href={CONTACT_DISCORD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.footerContactLink}
      >
        <DiscordIcon />
        <span>Discord</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </a>

      <a
        href={CONTACT_X_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.footerContactLink}
      >
        <XBrandIcon />
        <span>X ({CONTACT_X_HANDLE})</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </a>

      <button
        type="button"
        className={styles.footerContactButton}
        onClick={() => {
          const dialog = dialogRef.current;
          if (!dialog || dialog.open) return;
          dialog.removeAttribute("data-closing");
          dialog.showModal();
        }}
      >
        <WeChatIcon />
        <span>{t("WeChat", "微信")}</span>
        <span className={styles.footerSoonBadge}>{t("Soon", "筹备中")}</span>
      </button>

      <div className={styles.footerEmailRow}>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className={styles.footerContactLink}
        >
          <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>{CONTACT_EMAIL}</span>
        </a>
        <button
          type="button"
          className={styles.footerCopyBtn}
          data-copied={copied}
          onClick={handleCopyEmail}
          aria-label={
            copied
              ? t("Email copied", "已复制邮箱")
              : t("Copy email address", "复制邮箱地址")
          }
          title={
            copied
              ? t("Email copied", "已复制邮箱")
              : t("Copy email address", "复制邮箱地址")
          }
        >
          {copied ? (
            <Check size={13} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.contactDialog}
        aria-labelledby={titleId}
        data-top-layer-dialog=""
      >
        <div className={styles.contactDialogHeader}>
          <h1 id={titleId}>{t("WeChat", "微信联系")}</h1>
          <form
            method="dialog"
            onSubmit={(e) => {
              if (!supportsTopLayerExit()) {
                e.preventDefault();
                void closeTopLayer(dialogRef.current);
              }
            }}
          >
            <button
              type="submit"
              className={styles.contactDialogClose}
              aria-label={t("Close", "关闭")}
              autoFocus
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Replace placeholder with <Image src="/sites/fusion/contact/wechat-qr.png" width={180} height={180} alt={t("WeChat QR Code", "微信二维码")} /> once available */}
        <div className={styles.contactQrPlaceholder}>
          <QrCode size={40} strokeWidth={1.5} aria-hidden="true" />
          <strong>{t("QR Code Coming Soon", "微信二维码占位")}</strong>
          <span>
            {t(
              "Official WeChat QR code will appear here",
              "官方二维码上线后将替换此处",
            )}
          </span>
        </div>

        <p className={styles.contactDialogNote}>
          {t(
            "Our official WeChat QR code is being prepared. In the meantime, reach us on Discord or via support@skymythos.ai.",
            "官方微信二维码正在筹备中，当前欢迎加入 Discord 社区或发送邮件至 support@skymythos.ai 联系我们。",
          )}
        </p>

        <div className={styles.contactDialogActions}>
          <a
            href={CONTACT_DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <DiscordIcon />
            <span>Discord</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>
            <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{CONTACT_EMAIL}</span>
          </a>
        </div>
      </dialog>
    </div>
  );
}
