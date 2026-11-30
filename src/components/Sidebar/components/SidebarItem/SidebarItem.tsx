import { type ReactNode } from "react";

import { NavLink } from "react-router";

import clsx from "clsx";

import type { BoardColor } from "@/entities/board.ts";

import { useSidebarStore } from "@/stores/sidebar-store.ts";

import styles from "./SidebarItem.module.css";

type Props = {
  id: string | number;
  href?: string;
  ignoreActiveState?: boolean;
  title: ReactNode;
  color: BoardColor;
  icon: ReactNode;
  onClick?: () => void;
};

export default function SidebarItem({
  href,
  ignoreActiveState = false,
  title,
  color,
  icon,
  onClick,
}: Props): ReactNode {
  const isCollapsed = useSidebarStore((state) => state.isCollapsed);

  const className = clsx(
    styles["sidebar-item"],
    color,
    isCollapsed && styles.collapsed,
  );

  const children = (
    <>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.title}>{title}</span>
    </>
  );

  if (!href) {
    return (
      <button className={className} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        clsx(className, isActive && !ignoreActiveState && styles.active)
      }
    >
      {children}
    </NavLink>
  );
}
