import { ExperienceEntry } from '../Models';

// para cerrar la practica: Status 'stop' y poner End con la fecha final
export const Experience: readonly ExperienceEntry[] = [
  {
    Company: 'EYTLYR',
    CompanyFull: 'EYTLYR — Technology Consulting & Solutions S.A.C.',
    CompanyUrl: 'https://www.linkedin.com/company/eytlyr/',
    Logo: {
      Accent: 'Images/Companies/EytlyrMarkBlue.webp',
      Base: 'Images/Companies/EytlyrMarkLight.webp',
      Word: 'Images/Companies/EytlyrWord.webp',
    },
    Role: 'Software Development Intern',
    Start: '2026-08-17T00:00:00-05:00',
    Status: 'active',
    End: undefined,
    Activities: [],
  },
];
