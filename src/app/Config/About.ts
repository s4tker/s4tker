// texto del bloque about dentro de home, cada string es un parrafo
export const AboutText: readonly string[] = [
  "I'm a software developer focused on backend and full-stack development. I like working on the parts of an application that keep it reliable: business rules, data, authentication and the APIs that connect everything.",
  "I'm studying Software Engineering with Artificial Intelligence, and I'm currently a software development intern at EYTLYR.",
  "Security is the area I'm growing into. I've worked with login protection, role and permission management, rate limiting and validation, and I want to go deeper into application security.",
];

export const AboutFocus: readonly {
  Title: string;
  Text: string;
  Icon: 'Server' | 'Window' | 'ShieldCheck';
}[] = [
  {
    Title: 'Backend',
    Text: 'APIs, business logic, controllers, migrations and data design.',
    Icon: 'Server',
  },
  {
    Title: 'Frontend',
    Text: 'Angular interfaces, reusable components and API integration.',
    Icon: 'Window',
  },
  {
    Title: 'Security',
    Text: 'Authentication, RBAC, rate limiting and input validation.',
    Icon: 'ShieldCheck',
  },
];
