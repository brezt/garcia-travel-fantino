import { MapPinned } from "lucide-react";
import { defineType } from "sanity";
import { contentFields, documentsField, englishContentField } from "./shared";

export const destino = defineType({
  name: "destino",
  title: "Destinos",
  type: "document",
  icon: MapPinned,
  fields: [...contentFields, documentsField, englishContentField()],
  preview: { select: { title: "title", subtitle: "location", media: "heroImage" } },
});
