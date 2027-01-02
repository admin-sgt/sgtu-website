/**
 * The school's bachelor's subjects, as the programme list names them, and the
 * piece that stands for each where the school has no photograph yet: a poster,
 * a chair, a pair of headphones, a strip of film. The pieces are illustrations
 * rendered from the forms in forms.ts, never student work. Each is one picture at three
 * stages, all from the same viewpoint: drawn, as a white model, and made.
 */
import type { ImageMetadata } from "astro";
import posterDrawn from "@/media/schools/design/pieces/poster-drawn.webp";
import posterModel from "@/media/schools/design/pieces/poster-model.webp";
import posterMade from "@/media/schools/design/pieces/poster-made.webp";
import chairDrawn from "@/media/schools/design/pieces/chair-drawn.webp";
import chairModel from "@/media/schools/design/pieces/chair-model.webp";
import chairMade from "@/media/schools/design/pieces/chair-made.webp";
import headphonesDrawn from "@/media/schools/design/pieces/headphones-drawn.webp";
import headphonesModel from "@/media/schools/design/pieces/headphones-model.webp";
import headphonesMade from "@/media/schools/design/pieces/headphones-made.webp";
import filmDrawn from "@/media/schools/design/pieces/film-drawn.webp";
import filmModel from "@/media/schools/design/pieces/film-model.webp";
import filmMade from "@/media/schools/design/pieces/film-made.webp";
import { programmes } from "@/data/programmes-live";
import type { Block, School } from "@/data/schools/types";
import { formFor, type FormId } from "./forms";

export type Piece = { drawn: ImageMetadata; model: ImageMetadata; made: ImageMetadata };
export const pieces: Partial<Record<FormId, Piece>> = {
  communication: { drawn: posterDrawn, model: posterModel, made: posterMade },
  interior: { drawn: chairDrawn, model: chairModel, made: chairMade },
  product: { drawn: headphonesDrawn, model: headphonesModel, made: headphonesMade },
  animation: { drawn: filmDrawn, model: filmModel, made: filmMade },
};

/** One entry for each subject, in the order they stand side by side. Fashion, the one with photographs, is in the middle. */
const order: FormId[] = ["communication", "interior", "fashion", "product", "animation"];
export function subjectsOf(school: School) {
  const taught = school.sections.flatMap((s: Block) => (s.kind === "programmes" ? s.schools : []));
  const ug = programmes.filter((p) => p.level === "ug" && taught.includes(p.school));
  return order.flatMap((id) => ug.filter((p) => formFor(p.subject) === id).slice(0, 1).map((p) => ({ id, name: p.subject })));
}
