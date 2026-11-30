import { z } from "zod";

import { DescriptionSchema } from "@/schemas/description-schema.ts";
import { TitleSchema } from "@/schemas/title-schema.ts";

export const ListSchema = z.object({
  title: TitleSchema,
  description: DescriptionSchema,
});
