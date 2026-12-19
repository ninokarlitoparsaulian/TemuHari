// Registry template undangan. Kunci = id tema di THEMES (src/lib/themes.ts).
// Tema yang tidak terdaftar di sini memakai layout standar di InvitationView.
import type { ComponentType } from "react";
import type { InvitationData } from "@/components/InvitationView";
import { BotanicalInvitation } from "./BotanicalInvitation";

export type TemplateProps = {
  inv: InvitationData;
  guestName: string;
  slug: string | null;
};

export const TEMPLATE_RENDERERS: Record<string, ComponentType<TemplateProps>> = {
  botanical: BotanicalInvitation,
};
