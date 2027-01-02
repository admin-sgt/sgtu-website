import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // Public address behind nginx, e.g. https://cms.sgtuniversity.in; empty for local development
  url: env('PUBLIC_URL', ''),
  // Behind nginx: trust X-Forwarded-*, or the admin's secure login cookie is refused.
  // maxIpsCount 1 takes the address nginx itself added, not one sent by the client.
  proxy: env.bool('BEHIND_PROXY', false) ? { koa: true, maxIpsCount: 1 } : undefined,
  app: {
    keys: env.array('APP_KEYS')!,
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
