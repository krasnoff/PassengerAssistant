import { RoleType } from "@/types/roles";

export type Message = {
  id: string;
  role: RoleType;
  text: string;
  pending?: boolean; // show while sending
  error?: string | null;
};