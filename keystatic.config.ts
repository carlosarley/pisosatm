import { config, collection, fields } from '@keystatic/core'

export default config({
  storage: {
    kind: 'github',
    repo: {
      owner: 'carlosarley',
      name: 'pisosatm',
    },
  },
  ui: {
    brand: { name: 'Pisos ATM' },
  },
  collections: {
    blog: collection({
      label: 'Blog',
      slugField: 'title',
      path: 'content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Título del artículo' } }),
        excerpt: fields.text({
          label: 'Resumen (aparece en la lista del blog)',
          multiline: true,
          validation: { isRequired: true },
        }),
        date: fields.date({
          label: 'Fecha de publicación',
          validation: { isRequired: true },
        }),
        readTime: fields.text({
          label: 'Tiempo de lectura (ej: 5 min)',
          defaultValue: '5 min',
        }),
        category: fields.select({
          label: 'Categoría',
          options: [
            { label: 'Guías', value: 'Guías' },
            { label: 'Comparativas', value: 'Comparativas' },
            { label: 'Mantenimiento', value: 'Mantenimiento' },
            { label: 'Materiales', value: 'Materiales' },
            { label: 'Noticias', value: 'Noticias' },
          ],
          defaultValue: 'Guías',
        }),
        image: fields.text({
          label: 'Ruta de la imagen (ej: /images/pisos/foto.jpeg)',
          validation: { isRequired: true },
        }),
        imageAlt: fields.text({
          label: 'Descripción de la imagen (texto alternativo para SEO)',
          validation: { isRequired: true },
        }),
        content: fields.document({
          label: 'Contenido del artículo',
          formatting: true,
          links: true,
          dividers: true,
        }),
      },
    }),
  },
})
