import type { Schema, Struct } from '@strapi/strapi';

export interface ArticleSection extends Struct.ComponentSchema {
  collectionName: 'components_article_sections';
  info: {
    description: 'Bagian artikel: heading, paragraf, dan poin opsional';
    displayName: 'Article Section';
    icon: 'layer-group';
  };
  attributes: {
    bullets: Schema.Attribute.JSON;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    paragraphs: Schema.Attribute.JSON;
    sectionId: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'article.section': ArticleSection;
    }
  }
}
