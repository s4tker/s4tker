import { ExperienceEntry, Participation } from '../Models';

// si el trabajo termina: Status 'stop' y poner End con la fecha final
export const Experience: readonly ExperienceEntry[] = [
  {
    Company: 'EYTLYR',
    CompanyFull: 'EYTLYR — Technology Consulting & Solutions S.A.C.',
    CompanyUrl: 'https://www.linkedin.com/company/eytlyr/',
    CompanyLinks: [
      { Network: 'LinkedIn', Handle: 'EYTLYR', Url: 'https://www.linkedin.com/company/eytlyr/' },
      { Network: 'Instagram', Handle: '@eytlyr', Url: 'https://www.instagram.com/eytlyr/' },
      { Network: 'TikTok', Handle: '@eytlyr', Url: 'https://www.tiktok.com/@eytlyr' },
    ],
    Logo: {
      Accent: 'Images/Companies/EytlyrMarkBlue.webp',
      Base: 'Images/Companies/EytlyrMarkLight.webp',
      Word: 'Images/Companies/EytlyrWord.webp',
    },
    Role: { En: 'Software development', Es: 'Desarrollo de software' },
    Start: '2026-08-17T00:00:00-05:00',
    Status: 'active',
    End: undefined,
    Summary: [
      {
        En: 'I started at EYTLYR as an intern, from August 17 to December 5, 2026. When that period ended, I stayed with the company.',
        Es: 'Comencé en EYTLYR con prácticas formativas, del 17 de agosto al 5 de diciembre de 2026. Al terminar ese periodo, continué en la empresa.',
      },
      {
        En: "In this time I've worked on web applications, system features, business logic and security.",
        Es: 'En este tiempo he trabajado en aplicaciones web, funcionalidades del sistema, lógica de negocio y seguridad.',
      },
    ],
  },
];

export const Participations: readonly Participation[] = [
  {
    Name: 'Cajathon',
    Role: { En: 'Participant with the EYTLYR team', Es: 'Participante con el equipo de EYTLYR' },
    Text: {
      En: 'I took part in this challenge together with other members of the EYTLYR team.',
      Es: 'Participé en este reto junto a otros integrantes del equipo de EYTLYR.',
    },
  },
  {
    Name: 'Caja Trujillo',
    Role: { En: 'Participant', Es: 'Participante' },
    Text: {
      En: 'I took part in an innovation activity linked to Caja Trujillo.',
      Es: 'Participé en una actividad de innovación vinculada a Caja Trujillo.',
    },
  },
];
