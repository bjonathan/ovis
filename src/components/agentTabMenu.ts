import { Bot, Pencil, X } from "lucide-react";
import type { RowMenuItem } from "./RowMenu.tsx";

/**
 * The tab items of a sidebar agent row's menu (#4250), the same in the Agents list and under a workspace: the tab
 * row's New tab with agent…, Rename tab and Close tab, so an agent seen in the sidebar is renamed or closed without
 * opening it first. A null action leaves its item out; `watching` shows them disabled, as Mute alerts is.
 * Move tab left / right stay in the tab row: outside it they have no meaning.
 */
export function agentTabMenuItems({ newTab, rename, close, watching, divided, t }: {
  newTab: (() => void) | null;
  rename: (() => void) | null;
  /** null for a tab holding a locked agent, as the tab row leaves its Close out */
  close: (() => void) | null;
  watching: boolean;
  /** the agent's own items stand above: a divider sets the tab's apart */
  divided: boolean;
  t: (key: string) => string;
}): RowMenuItem[] {
  const items: RowMenuItem[] = [
    ...(newTab === null ? [] : [{ id: "new-agent-tab", label: t("New tab with agent…"), icon: Bot, disabled: watching, run: newTab }]),
    ...(rename === null ? [] : [{ id: "rename-tab", label: t("Rename tab"), icon: Pencil, disabled: watching, run: rename }]),
    // a split tab closes as a whole: the tab row's confirmation names what goes with it
    ...(close === null || watching ? [] : [{ id: "close-tab", label: t("Close tab"), icon: X, danger: true, run: close }]),
  ];
  return divided ? items.map((item, index) => index === 0 ? { ...item, divider: true } : item) : items;
}
