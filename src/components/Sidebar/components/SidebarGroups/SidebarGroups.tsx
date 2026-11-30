import { type ComponentProps, type ReactNode } from "react";

import { toast } from "react-toastify";

import clsx from "clsx";

import { getAllBoardsApi } from "@/api/board/get-all-boards-api.ts";

import ApiError from "@/components/ApiError/ApiError.tsx";
import Initials from "@/components/Initials/Initials.tsx";
import Loading from "@/components/Loading/Loading.tsx";
import SidebarItem from "@/components/Sidebar/components/SidebarItem/SidebarItem.tsx";
import ThemeSwitch from "@/components/Sidebar/components/ThemeSwitch/ThemeSwitch.tsx";

import { useApi } from "@/hooks/useApi.ts";

import MingcuteHome7Line from "@/icons/MingcuteHome7Line.tsx";
import MingcuteMoonStarsLine from "@/icons/MingcuteMoonStarsLine.tsx";
import MingcuteSettings5Line from "@/icons/MingcuteSettings5Line.tsx";

import { useSidebarStore } from "@/stores/sidebar-store.ts";
import { useThemeStore } from "@/stores/theme-store.ts";

import styles from "./SidebarGroups.module.css";

type SidebarGroup = {
  title?: string;
  items: ComponentProps<typeof SidebarItem>[];
};

export default function SidebarGroups(): ReactNode {
  const isCollapsed = useSidebarStore((state) => state.isCollapsed);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  const { response, isLoading, isError, error } = useApi(
    getAllBoardsApi,
    "boardupdate",
  );

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    toast.error(error.message, { toastId: "get-all-boards-api-error" });
    return <ApiError error={error.error} message={error.message} />;
  }

  const groups: SidebarGroup[] = [
    {
      items: [
        {
          id: "home",
          href: "/",
          title: "Home",
          color: "gray",
          icon: <MingcuteHome7Line />,
        },
      ],
    },
    {
      title: "System",
      items: [
        {
          id: "settings",
          href: "/settings",
          title: "Settings",
          color: "gray",
          icon: <MingcuteSettings5Line />,
        },
        {
          id: "theme",
          title: <ThemeSwitch />,
          color: "gray",
          icon: <MingcuteMoonStarsLine />,
          onClick: toggleTheme,
        },
      ],
    },
    {
      title: "Boards",
      items: response.result.map((board) => ({
        id: board.id,
        href: `/board/${board.id}`,
        title: board.title,
        color: board.color,
        icon: <Initials title={board.title} color={board.color} />,
      })),
    },
  ];

  const visibleGroups = groups.filter((group) => group.items.length > 0);

  return visibleGroups.map((group, groupIndex) => (
    <div
      key={groupIndex}
      className={clsx(styles.group, isCollapsed && styles.collapsed)}
    >
      {group.title && (
        <div className={styles.title}>
          {isCollapsed ? group.title[0] : group.title}
        </div>
      )}
      <ul>
        {group.items.map((item) => (
          <li key={item.id}>
            <SidebarItem {...item} />
          </li>
        ))}
      </ul>
    </div>
  ));
}
