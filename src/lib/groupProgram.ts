import type { FaqItem } from './sanityTypes'

/**
 * El grupo está sin definir (diciembre de 2026). Mientras valga `false`, la web no
 * muestra precio, duración, contenidos, plazas, reserva ni preguntas frecuentes del
 * grupo, aunque sigan guardados en Sanity. Antes de ponerlo en `true`, actualizar
 * esos textos en Sanity.
 */
export const GROUP_DETAILS_CONFIRMED: boolean = false

export const GROUP_PENDING_TEXT =
  "Estoy dando forma al grupo. Cuando esté listo, contaré aquí los detalles."

export const GROUP_PROGRAM = {
  navLabel: "Terapia grupal",
  eyebrow: "Terapia grupal",
  name: "Programa: Mirarte distinto",
  fullTitle: "Terapia grupal | Programa: Mirarte distinto",
  description:
    "Un proceso grupal para salir del bucle de la ansiedad, entender tus patrones y empezar a relacionarte de otra manera",
}

const GROUP_THERAPY_COPY_REGEX = /grupo terap[eé]utico/gi

export function normalizeGroupProgramText(text?: string) {
  return text?.replace(GROUP_THERAPY_COPY_REGEX, GROUP_PROGRAM.navLabel)
}

export function visibleFaqItems(items?: FaqItem[] | null): FaqItem[] {
  return (items ?? []).filter(
    (item) => GROUP_DETAILS_CONFIRMED || (item.category !== 'grupal' && item.category !== 'group')
  )
}

type NavLinkLike = {
  label: string
  href: string
  children?: NavLinkLike[]
}

export function normalizeGroupProgramNavLinks<T extends NavLinkLike>(links: T[] = []): T[] {
  return links.map((link) => ({
    ...link,
    label: normalizeGroupProgramText(link.label) ?? link.label,
    children: link.children ? normalizeGroupProgramNavLinks(link.children) : link.children,
  }) as T)
}
