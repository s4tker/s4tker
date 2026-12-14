import { Localized } from '../Models';

// texto del bloque about dentro de home, cada item es un parrafo
export const AboutText: readonly Localized[] = [
  {
    En: "I'm a software developer and I like working on web applications, especially the part that makes them work: the logic, the data handling and the rules they follow.",
    Es: 'Soy desarrollador de software y me gusta trabajar en aplicaciones web, sobre todo en la parte que las hace funcionar: la lógica, el manejo de datos y las reglas que siguen.',
  },
  {
    En: "I've worked on authentication, role and permission management, validation and other parts of application development. I'm also interested in security and in understanding how to prevent problems in the systems I build.",
    Es: 'He trabajado en autenticación, gestión de roles y permisos, validaciones y otras partes del desarrollo de aplicaciones. También me interesa la seguridad y entender cómo prevenir problemas en los sistemas que construyo.',
  },
  {
    En: 'AI tools are part of how I work, from writing prompts to creating custom instructions and skills for coding assistants.',
    Es: 'Las herramientas de inteligencia artificial son parte de mi forma de trabajar, desde escribir prompts hasta crear instrucciones y skills personalizadas para asistentes de programación.',
  },
  {
    En: 'My training is in Software Engineering with Artificial Intelligence at SENATI.',
    Es: 'Mi formación es en Ingeniería de Software con Inteligencia Artificial en SENATI.',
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
      En: 'Application logic, business rules and data handling.',
      Es: 'La lógica de la aplicación, las reglas de negocio y el manejo de datos.',
    },
    Icon: 'Server',
  },
  {
    Title: { En: 'Frontend', Es: 'Frontend' },
    Text: {
      En: 'Web interfaces with Angular and TypeScript.',
      Es: 'Interfaces web con Angular y TypeScript.',
    },
    Icon: 'Window',
  },
  {
    Title: { En: 'Security', Es: 'Seguridad' },
    Text: {
      En: 'Authentication, permissions, validation and rate limiting.',
      Es: 'Autenticación, permisos, validaciones y rate limiting.',
    },
    Icon: 'ShieldCheck',
  },
];
