import {
  Code,
  Code2,
  File,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  type LucideIcon,
  Sparkles,
  StickyNote,
  Terminal,
} from "lucide-react";

import { itemTypes, type MockItemType } from "@/lib/mock-data";

/** Maps the icon name stored on each item type to its lucide component. */
export const typeIconMap: Record<string, LucideIcon> = {
  Code,
  Code2,
  Sparkles,
  FileText,
  StickyNote,
  Terminal,
  File,
  Image: ImageIcon,
  Link: LinkIcon,
};

/** Resolves an item type's stored icon name to a lucide component, with a fallback. */
export function getTypeIcon(iconName: string | null | undefined): LucideIcon {
  return (iconName ? typeIconMap[iconName] : undefined) ?? File;
}

/** Route segment for an item type, e.g. "Snippet" -> "/items/snippets". */
export function typeHref(type: { name: string }): string {
  return `/items/${type.name.toLowerCase()}s`;
}

/** Lookup of item type by id, for resolving an item's type. */
export const itemTypeById: Map<string, MockItemType> = new Map(
  itemTypes.map((type) => [type.id, type])
);
