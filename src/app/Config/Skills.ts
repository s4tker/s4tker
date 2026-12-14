import { SkillGroup } from '../Models';

// sin niveles ni porcentajes, solo lo que he usado
export const Skills: readonly SkillGroup[] = [
  {
    Name: { En: 'Backend', Es: 'Backend' },
    Icon: 'Server',
    Items: ['PHP', 'Laravel', 'Python', 'Flask', 'Node.js', 'NestJS'],
  },
  {
    Name: { En: 'Frontend', Es: 'Frontend' },
    Icon: 'Layout',
    Items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS'],
  },
  {
    Name: { En: 'Databases', Es: 'Bases de datos' },
    Icon: 'Database',
    Items: ['PostgreSQL', 'MySQL'],
  },
  {
    Name: { En: 'Security', Es: 'Seguridad' },
    Icon: 'Shield',
    Items: [
      { En: 'Authentication', Es: 'Autenticación' },
      { En: 'Permission management', Es: 'Gestión de permisos' },
      'RBAC',
      { En: 'Validation', Es: 'Validaciones' },
      'Rate limiting',
    ],
  },
  {
    Name: { En: 'Development and environment', Es: 'Desarrollo y entorno' },
    Icon: 'Wrench',
    Items: ['Git', 'GitHub', 'Docker', 'Arch Linux', 'Neovim'],
  },
  {
    Name: { En: 'Artificial intelligence tools', Es: 'Herramientas de inteligencia artificial' },
    Icon: 'Bot',
    Text: {
      En: "I've used these tools to help with different development tasks. I've also tried writing prompts and creating custom skills, with instructions that adapt an assistant to a specific task.",
      Es: 'He usado estas herramientas como apoyo en diferentes tareas de desarrollo. También he experimentado con prompts y skills personalizadas, con instrucciones que adaptan un asistente a una tarea concreta.',
    },
    Items: ['ChatGPT', 'Codex', 'Claude', 'Claude Code'],
  },
];
