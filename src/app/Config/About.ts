import { Localized } from '../Models';

// texto del bloque about dentro de home, cada item es un parrafo
export const AboutText: readonly Localized[] = [
  {
    En: "I'm a software developer focused on backend and full-stack development. I like working on the parts of an application that keep it reliable: business rules, data, authentication and the APIs that connect everything.",
    Es: 'Soy desarrollador de software enfocado en backend y full-stack. Me gusta trabajar en las partes que hacen confiable a una aplicación: reglas de negocio, datos, autenticación y las APIs que conectan todo.',
  },
  {
    En: "I'm studying Software Engineering with Artificial Intelligence, and I'm currently a software development intern at EYTLYR.",
    Es: 'Estudio Ingeniería de Software con Inteligencia Artificial y actualmente soy practicante de desarrollo de software en EYTLYR.',
  },
  {
    En: "Security is the area I'm growing into. I've worked with login protection, role and permission management, rate limiting and validation, and I want to go deeper into application security.",
    Es: 'La seguridad es el área en la que estoy creciendo. He trabajado con protección de login, gestión de roles y permisos, rate limiting y validaciones, y quiero profundizar en la seguridad de aplicaciones.',
  },
];

export const AboutFocus: readonly {
  Title: Localized;
  Text: Localized;
  Icon: 'Server' | 'Window' | 'ShieldCheck';
}[] = [
  {
    Title: { En: 'Backend', Es: 'Backend' },
    Text: {
      En: 'APIs, business logic, controllers, migrations and data design.',
      Es: 'APIs, lógica de negocio, controladores, migraciones y diseño de datos.',
    },
    Icon: 'Server',
  },
  {
    Title: { En: 'Frontend', Es: 'Frontend' },
    Text: {
      En: 'Angular interfaces, reusable components and API integration.',
      Es: 'Interfaces en Angular, componentes reutilizables e integración con APIs.',
    },
    Icon: 'Window',
  },
  {
    Title: { En: 'Security', Es: 'Seguridad' },
    Text: {
      En: 'Authentication, RBAC, rate limiting and input validation.',
      Es: 'Autenticación, RBAC, rate limiting y validación de entradas.',
    },
    Icon: 'ShieldCheck',
  },
];
