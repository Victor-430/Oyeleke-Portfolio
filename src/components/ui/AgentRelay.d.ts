import type { ReactElement, ReactNode } from "react";

export interface RelayAgent {
  id: string;
  name: string;
  task?: string;
  icon?: ReactNode;
  color?: string;
  disabled?: boolean;
}

export interface AgentRelayProps {
  agents?: RelayAgent[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  label?: string;
  ariaLabel?: string;
  width?: number | string;
  spacing?: number;
  /** Height of each option, in px. */
  optionHeight?: number;
  duration?: number;
  showTasks?: boolean;
  colored?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function AgentRelay(props: AgentRelayProps): ReactElement | null;
