import { SiteIdentity } from '../Models';

// datos de identidad, se usan en el layout y en los metadatos
export const Site: SiteIdentity = {
  User: 's4tker',
  Host: 'v0rt3x',
  Role: {
    En: 'Software Developer | Backend & Full-Stack',
    Es: 'Desarrollador de software | Backend & Full-Stack',
  },
  Focus: [
    { En: 'Backend', Es: 'Backend' },
    { En: 'Web applications', Es: 'Aplicaciones web' },
    { En: 'System security', Es: 'Seguridad de sistemas' },
  ],
  Description: {
    En: "I'm part of EYTLYR, where I work in software development. I'm most interested in backend, building web applications and system security.",
    Es: 'Formo parte de EYTLYR, donde trabajo en desarrollo de software. Me interesan sobre todo el backend, la construcción de aplicaciones web y la seguridad de los sistemas.',
  },
  SiteUrl: 'https://s4tker.github.io/s4tker/',
};
