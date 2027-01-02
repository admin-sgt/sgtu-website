import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksCards extends Struct.ComponentSchema {
  collectionName: 'components_blocks_cards';
  info: {
    description: 'Centres, labs, clubs, career paths';
    displayName: 'Cards';
    icon: 'dashboard';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    items: Schema.Attribute.Component<'site.card', true>;
    kicker: Schema.Attribute.String;
    layout: Schema.Attribute.Enumeration<['grid', 'compact']>;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksCareers extends Struct.ComponentSchema {
  collectionName: 'components_blocks_careers';
  info: {
    description: 'Placement figures, recruiters and alumni';
    displayName: 'Careers';
    icon: 'briefcase';
  };
  attributes: {
    alumni: Schema.Attribute.Component<'site.alumnus', true>;
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    recruiters: Schema.Attribute.Component<'shared.list-item', true>;
    stats: Schema.Attribute.Component<'site.stat', true>;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksChapters extends Struct.ComponentSchema {
  collectionName: 'components_blocks_chapters';
  info: {
    description: 'The story: photo beside text, sides alternate';
    displayName: 'Chapters';
    icon: 'layer';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    items: Schema.Attribute.Component<'site.chapter', true>;
    kicker: Schema.Attribute.String;
    nav: Schema.Attribute.String;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksFaq extends Struct.ComponentSchema {
  collectionName: 'components_blocks_faqs';
  info: {
    description: 'Questions applicants ask';
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    items: Schema.Attribute.Component<'shared.faq', true>;
    kicker: Schema.Attribute.String;
    nav: Schema.Attribute.String;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksIntro extends Struct.ComponentSchema {
  collectionName: 'components_blocks_intros';
  info: {
    description: 'Who we are: paragraphs, a photo, figures and approval badges';
    displayName: 'Intro';
    icon: 'information';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    badges: Schema.Attribute.Component<'shared.list-item', true>;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    nav: Schema.Attribute.String;
    paragraphs: Schema.Attribute.Component<'shared.list-item', true>;
    photo: Schema.Attribute.Component<'site.photo', false>;
    stats: Schema.Attribute.Component<'site.stat', true>;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksLeader extends Struct.ComponentSchema {
  collectionName: 'components_blocks_leaders';
  info: {
    description: "The dean's message";
    displayName: 'Leader';
    icon: 'quote';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    link: Schema.Attribute.Component<'site.link', false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    nav: Schema.Attribute.String;
    paragraphs: Schema.Attribute.Component<'shared.list-item', true>;
    photo: Schema.Attribute.Component<'site.photo', false>;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksNews extends Struct.ComponentSchema {
  collectionName: 'components_blocks_news';
  info: {
    description: 'Latest news and events';
    displayName: 'News';
    icon: 'feather';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    items: Schema.Attribute.Component<'site.news-item', true>;
    kicker: Schema.Attribute.String;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksPartners extends Struct.ComponentSchema {
  collectionName: 'components_blocks_partners';
  info: {
    description: 'Approvals, partner universities, industry partners';
    displayName: 'Partners';
    icon: 'handHeart';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    groups: Schema.Attribute.Component<'site.partner-group', true>;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksPeople extends Struct.ComponentSchema {
  collectionName: 'components_blocks_peoples';
  info: {
    description: 'Faculty to meet and a link to the directory';
    displayName: 'People';
    icon: 'user';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    people: Schema.Attribute.Component<'site.person', true>;
    stats: Schema.Attribute.Component<'site.stat', true>;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface BlocksProgrammes extends Struct.ComponentSchema {
  collectionName: 'components_blocks_programmes';
  info: {
    description: "Lists the programmes of the given faculties from the site's programme catalogue";
    displayName: 'Programmes';
    icon: 'book';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    links: Schema.Attribute.Component<'site.link', true>;
    nav: Schema.Attribute.String;
    pgNote: Schema.Attribute.Text;
    phdNote: Schema.Attribute.Text;
    schools: Schema.Attribute.Component<'shared.list-item', true>;
    shortNote: Schema.Attribute.Text;
    surface: Schema.Attribute.Enumeration<['plain', 'muted', 'tint']>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    ugNote: Schema.Attribute.Text;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    description: 'Titled card with optional text and image (why-choose items, labs)';
    displayName: 'Card';
    icon: 'dashboard';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaq extends Struct.ComponentSchema {
  collectionName: 'components_shared_faqs';
  info: {
    description: '';
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.RichText;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFee extends Struct.ComponentSchema {
  collectionName: 'components_shared_fees';
  info: {
    description: '';
    displayName: 'Fee';
    icon: 'priceTag';
  };
  attributes: {
    amount: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedKeyValue extends Struct.ComponentSchema {
  collectionName: 'components_shared_key_values';
  info: {
    description: '';
    displayName: 'Key / value';
    icon: 'layout';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.Text;
  };
}

export interface SharedLeader extends Struct.ComponentSchema {
  collectionName: 'components_shared_leaders';
  info: {
    description: 'Dean or head: message for the school home, bio for their own page';
    displayName: 'Leader';
    icon: 'crown';
  };
  attributes: {
    bio: Schema.Attribute.RichText;
    email: Schema.Attribute.String;
    message: Schema.Attribute.RichText;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.String;
  };
}

export interface SharedListItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_list_items';
  info: {
    description: '';
    displayName: 'List item';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedListSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_list_sections';
  info: {
    description: '';
    displayName: 'List section';
    icon: 'bulletList';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.list-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLogo extends Struct.ComponentSchema {
  collectionName: 'components_shared_logos';
  info: {
    description: 'Recruiter, accreditation or partner logo';
    displayName: 'Logo';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SharedProfile extends Struct.ComponentSchema {
  collectionName: 'components_shared_profiles';
  info: {
    description: 'Advisory board member, alumnus or testimonial';
    displayName: 'Profile';
    icon: 'user';
  };
  attributes: {
    batch: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images'>;
    quote: Schema.Attribute.Text;
    role: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String;
    robots: Schema.Attribute.String;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SiteAlumnus extends Struct.ComponentSchema {
  collectionName: 'components_site_alumnus';
  info: {
    description: 'A graduate and where they work';
    displayName: 'Alumnus';
    icon: 'user';
  };
  attributes: {
    batch: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    org: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Component<'site.photo', false>;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SiteCard extends Struct.ComponentSchema {
  collectionName: 'components_site_cards';
  info: {
    description: 'A centre, lab, club or theme';
    displayName: 'Card item';
    icon: 'dashboard';
  };
  attributes: {
    href: Schema.Attribute.String;
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    icon: Schema.Attribute.String;
    meta: Schema.Attribute.String;
    more: Schema.Attribute.Component<'site.photo', true>;
    photo: Schema.Attribute.Component<'site.photo', false>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SiteChapter extends Struct.ComponentSchema {
  collectionName: 'components_site_chapters';
  info: {
    description: 'Photo beside text, one chapter of the story';
    displayName: 'Chapter';
    icon: 'layer';
  };
  attributes: {
    hue: Schema.Attribute.Enumeration<
      ['cyan', 'magenta', 'mint', 'purple', 'gold', 'sky', 'sweet', 'blue']
    >;
    kicker: Schema.Attribute.String;
    link: Schema.Attribute.Component<'site.link', false>;
    photo: Schema.Attribute.Component<'site.photo', false> &
      Schema.Attribute.Required;
    points: Schema.Attribute.Component<'shared.list-item', true>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SiteContact extends Struct.ComponentSchema {
  collectionName: 'components_site_contacts';
  info: {
    description: 'The closing band of a school page';
    displayName: 'Contact band';
    icon: 'phone';
  };
  attributes: {
    coordinator: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    phone: Schema.Attribute.String;
    phoneHref: Schema.Attribute.String;
    place: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SiteLine extends Struct.ComponentSchema {
  collectionName: 'components_site_lines';
  info: {
    description: 'One text of a page. Only `text` is for editing; `original` is how the page finds its place.';
    displayName: 'Line';
  };
  attributes: {
    original: Schema.Attribute.Text & Schema.Attribute.Required;
    text: Schema.Attribute.Text;
    where: Schema.Attribute.String;
  };
}

export interface SiteLink extends Struct.ComponentSchema {
  collectionName: 'components_site_links';
  info: {
    description: 'A labelled link';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SiteNewsItem extends Struct.ComponentSchema {
  collectionName: 'components_site_news_items';
  info: {
    description: 'One news story or event';
    displayName: 'News item';
    icon: 'feather';
  };
  attributes: {
    date: Schema.Attribute.Date & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Component<'site.photo', false>;
    tag: Schema.Attribute.Enumeration<
      ['News', 'Event', 'Achievement', 'Research']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'News'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SitePartner extends Struct.ComponentSchema {
  collectionName: 'components_site_partners';
  info: {
    description: 'A partner, approval or membership';
    displayName: 'Partner';
    icon: 'handHeart';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    note: Schema.Attribute.String;
  };
}

export interface SitePartnerGroup extends Struct.ComponentSchema {
  collectionName: 'components_site_partner_groups';
  info: {
    description: 'A named group of partners';
    displayName: 'Partner group';
    icon: 'apps';
  };
  attributes: {
    items: Schema.Attribute.Component<'site.partner', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SitePerson extends Struct.ComponentSchema {
  collectionName: 'components_site_persons';
  info: {
    description: 'A faculty member to meet';
    displayName: 'Person';
    icon: 'user';
  };
  attributes: {
    area: Schema.Attribute.String;
    href: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Component<'site.photo', false>;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SitePhoto extends Struct.ComponentSchema {
  collectionName: 'components_site_photos';
  info: {
    description: 'An image with its alt text (leave alt empty for a decorative photo)';
    displayName: 'Photo';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface SitePicture extends Struct.ComponentSchema {
  collectionName: 'components_site_pictures';
  info: {
    description: 'One picture of a page. Replace `image`; `source` is how the page finds its place.';
    displayName: 'Picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    source: Schema.Attribute.String & Schema.Attribute.Required;
    where: Schema.Attribute.String;
  };
}

export interface SiteStat extends Struct.ComponentSchema {
  collectionName: 'components_site_stats';
  info: {
    description: 'A number with its label; put the year or source in the note';
    displayName: 'Figure';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    note: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blocks.cards': BlocksCards;
      'blocks.careers': BlocksCareers;
      'blocks.chapters': BlocksChapters;
      'blocks.faq': BlocksFaq;
      'blocks.intro': BlocksIntro;
      'blocks.leader': BlocksLeader;
      'blocks.news': BlocksNews;
      'blocks.partners': BlocksPartners;
      'blocks.people': BlocksPeople;
      'blocks.programmes': BlocksProgrammes;
      'shared.card': SharedCard;
      'shared.faq': SharedFaq;
      'shared.fee': SharedFee;
      'shared.key-value': SharedKeyValue;
      'shared.leader': SharedLeader;
      'shared.list-item': SharedListItem;
      'shared.list-section': SharedListSection;
      'shared.logo': SharedLogo;
      'shared.profile': SharedProfile;
      'shared.seo': SharedSeo;
      'site.alumnus': SiteAlumnus;
      'site.card': SiteCard;
      'site.chapter': SiteChapter;
      'site.contact': SiteContact;
      'site.line': SiteLine;
      'site.link': SiteLink;
      'site.news-item': SiteNewsItem;
      'site.partner': SitePartner;
      'site.partner-group': SitePartnerGroup;
      'site.person': SitePerson;
      'site.photo': SitePhoto;
      'site.picture': SitePicture;
      'site.stat': SiteStat;
    }
  }
}
