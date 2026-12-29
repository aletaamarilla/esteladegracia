import { defineType } from 'sanity'
import { ALLOWED_ICONS } from '../shared/iconList'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contacto',
  type: 'document',
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return { title: title || 'Contacto' }
    },
  },
  fields: [
    {
      name: 'sectionLabel',
      title: 'Etiqueta de sección',
      type: 'string',
      description: 'Texto pequeño que aparece encima del título (ej. "Hablemos").',
    },
    {
      name: 'title',
      title: 'Título',
      type: 'string',
      description: 'Título principal de la página de contacto.',
    },
    {
      name: 'titleHighlight',
      title: 'Texto resaltado',
      type: 'string',
      description: 'Parte del título que aparece en color destacado.',
    },
    {
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'string',
      description: 'Frase de apoyo bajo el título para animar a escribir.',
    },
    {
      name: 'whatsappSection',
      title: 'Sección WhatsApp',
      type: 'object',
      description: 'Bloque para contactar directamente por WhatsApp, la única vía de contacto de la página.',
      fields: [
        { name: 'title', title: 'Título', type: 'string', description: 'Titular de la sección WhatsApp (ej. "Escríbeme por WhatsApp").' },
        { name: 'description', title: 'Descripción', type: 'string', description: 'Texto de apoyo que anima a escribir.' },
        { name: 'buttonText', title: 'Texto del botón', type: 'string', description: 'Texto del botón de WhatsApp (ej. "Escríbeme por WhatsApp").' },
      ],
    },
    {
      name: 'sideImage',
      title: 'Imagen lateral',
      type: 'image',
      options: { hotspot: true },
      description: 'Foto cálida que aparece junto al bloque de WhatsApp.',
    },
    {
      name: 'infoCards',
      title: 'Tarjetas de información',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'icon', title: 'Icono', type: 'string', options: { list: ALLOWED_ICONS, layout: 'dropdown' } },
            { name: 'title', title: 'Título', type: 'string' },
            { name: 'description', title: 'Descripción', type: 'string' },
          ],
        },
      ],
      description: 'Tarjetas informativas debajo del bloque de WhatsApp (ej. horario, email, ubicación).',
    },
  ],
})
