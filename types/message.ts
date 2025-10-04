import { RoleType } from "@/types/roles";

export type Message = {
  id: string;
  role: RoleType;
  content: string | Array<any>;
  pending?: boolean; // show while sending
  error?: string | null;
};