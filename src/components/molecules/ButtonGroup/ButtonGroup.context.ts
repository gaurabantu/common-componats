import { createContext, useContext } from "react";
import type { ButtonGroupContextValue } from "./ButtonGroup.types";

/**
 * ButtonGroup context in a React-only, CSS-free module so `Button` (atom) can read it without
 * importing the ButtonGroup component (no import cycle, no ButtonGroup.css side effect).
 */
export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(null);

/** Class every joined segment carries (direct children via the group, nested triggers via Button). */
export const BUTTON_GROUP_SEGMENT_CLASS = "ds-button-group__segment";

/** Class on the group root; a Button whose DOM parent has it is a segment of that group. */
export const BUTTON_GROUP_ROOT_CLASS = "ds-button-group";

/**
 * Optional access to the nearest group (returns `null` outside a `ButtonGroup`).
 * Lets components other than direct `Button` children (e.g. a Button wrapped in a ToolTip)
 * read the group's size / variant / disabled.
 */
export function useButtonGroupContext(): ButtonGroupContextValue | null {
  return useContext(ButtonGroupContext);
}
