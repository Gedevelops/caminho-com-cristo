import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  ui: {
    brand: { name: 'Caminho com Cristo' },
  },
  collections: {
    blog: collection({
      label: 'Artigos',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Título' } }),
        description: fields.text({
          label: 'Descrição',
          multiline: true,
          validation: { isRequired: true },
        }),
        pubDate: fields.date({
          label: 'Data de publicação',
          validation: { isRequired: true },
        }),
        updatedDate: fields.date({ label: 'Data de atualização' }),
        content: fields.markdoc({ label: 'Conteúdo' }),
      },
    }),
  },
});
