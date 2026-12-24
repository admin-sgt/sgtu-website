/**
 * Erika's orb, drawn exactly as on the floating "Ask Erika AI" tab
 * (components/AiAssistant.tsx): brand blue, cyan and pesto, turning.
 * Used wherever the site offers to ask Erika, so she always looks the same.
 */
import { cx } from "@/lib/cx";
import s from "./ErikaOrb.module.css";

type Props = { size?: "sm" | "md" | "lg"; className?: string };

export default function ErikaOrb({ size = "sm", className }: Props) {
  return (
    <span className={cx(s["erika-orb"], s[`erika-orb-${size}`], className)} aria-hidden="true"><span className={s["erika-orb-core"]} /></span>
  );
}
