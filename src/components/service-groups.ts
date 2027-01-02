import { PanelsTopLeft, SquarePlay, Workflow } from "lucide-react";

/** Ba nhóm giải pháp. key cũng là id của nhóm trên trang Services (T4). */
export const serviceGroups = [
  { key: "content", Icon: SquarePlay },
  { key: "management", Icon: PanelsTopLeft },
  { key: "workflow", Icon: Workflow },
] as const;
