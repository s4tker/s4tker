import { SkillGroup } from '../Models';

// sin niveles ni porcentajes, solo lo que uso
export const Skills: readonly SkillGroup[] = [
  {
    Name: { En: 'Backend & APIs', Es: 'Backend y APIs' },
    Icon: 'Server',
    Items: [
      'PHP',
      'Laravel',
      'Python',
      'Flask',
      'Node.js',
      'NestJS',
      'REST APIs',
      { En: 'Business logic', Es: 'Lógica de negocio' },
    ],
  },
  {
    Name: { En: 'Frontend Development', Es: 'Desarrollo Frontend' },
    Icon: 'Layout',
    Items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS', 'Blade'],
  },
  {
    Name: { En: 'Databases', Es: 'Bases de datos' },
    Icon: 'Database',
    Items: [
      'MySQL',
      'PostgreSQL',
      { En: 'Migrations', Es: 'Migraciones' },
      { En: 'Data modeling', Es: 'Modelado de datos' },
    ],
  },
  {
    Name: { En: 'Security', Es: 'Seguridad' },
    Icon: 'Shield',
    Items: [
      { En: 'Authentication', Es: 'Autenticación' },
      { En: 'Role-based access control', Es: 'Control de acceso por roles' },
      'Rate limiting',
      { En: 'Input validation', Es: 'Validación de entradas' },
    ],
  },
  {
    Name: { En: 'Tools & Technologies', Es: 'Herramientas y tecnologías' },
    Icon: 'Wrench',
    Items: ['Git', 'GitHub', 'Pull requests', 'Arch Linux', 'bspwm', 'Neovim', 'Postman'],
  },
];
