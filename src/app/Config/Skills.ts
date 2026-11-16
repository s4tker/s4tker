import { SkillGroup } from '../Models';

// sin niveles ni porcentajes, solo lo que uso
export const Skills: readonly SkillGroup[] = [
  {
    Name: 'Backend & APIs',
    Icon: 'Server',
    Items: [
      'PHP',
      'Laravel',
      'Python',
      'Flask',
      'Node.js',
      'NestJS',
      'REST APIs',
      'Business logic',
    ],
  },
  {
    Name: 'Frontend Development',
    Icon: 'Layout',
    Items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS', 'Blade'],
  },
  {
    Name: 'Databases',
    Icon: 'Database',
    Items: ['MySQL', 'PostgreSQL', 'Migrations', 'Data modeling'],
  },
  {
    Name: 'Security',
    Icon: 'Shield',
    Items: ['Authentication', 'Role-based access control', 'Rate limiting', 'Input validation'],
  },
  {
    Name: 'Tools & Technologies',
    Icon: 'Wrench',
    Items: ['Git', 'GitHub', 'Pull requests', 'Arch Linux', 'bspwm', 'Neovim', 'Postman'],
  },
];
