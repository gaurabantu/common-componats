import type { HTMLAttributes } from "react";
import type { DrawerProps } from "../Drawer";

export type SidePanelSide = "right" | "left";

export interface SidePanelProps
  extends Pick<
      DrawerProps,
      | "open"
      | "onOpenChange"
      | "title"
      | "description"
      | "headerActions"
      | "onBeforeClose"
      | "footer"
      | "children"
      | "bodyClassName"
      | "showCloseButton"
      | "closeLabel"
      | "closeOnEscape"
    >,
    /* HTML attributes (`style`, `data-*` …) apply to the docked panel; the Drawer takes `id` and `className`. */
    Omit<HTMLAttributes<HTMLElement>, "title" | "children"> {
  /** Side of the content it sits on. Place the element on the same side in your row. @default "right" */
  side?: SidePanelSide;
  /** Panel width: a number is px, a string any CSS length. @default 360 */
  width?: number | string;
  /**
   * Below this viewport width (px) the panel opens as a modal `Drawer` over the page, because there is no
   * room for two columns. The content is mounted again when the window crosses this width. @default 1024
   */
  overlayBelowWidth?: number;
}
