import { Localized } from '../Models';

// textos fijos de la interfaz en ingles y español
export const Ui = {
  // general
  SkipToContent: { En: 'Skip to content', Es: 'Saltar al contenido' },
  BackToTop: { En: 'back to top', Es: 'volver arriba' },
  BackToHome: { En: 'Back to home', Es: 'Volver al inicio' },
  PagesNav: { En: 'Previous and next view', Es: 'Vista anterior y siguiente' },
  PrevPage: { En: 'Previous', Es: 'Anterior' },
  NextPage: { En: 'Next', Es: 'Siguiente' },
  SwitchLanguage: { En: 'Cambiar a español', Es: 'Switch to English' },
  ToLightTheme: { En: 'Switch to light theme', Es: 'Cambiar a tema claro' },
  ToDarkTheme: { En: 'Switch to dark theme', Es: 'Cambiar a tema oscuro' },
  BuiltWith: { En: 'Built with Angular', Es: 'Hecho con Angular' },
  At: { En: 'at', Es: 'en' },

  // menu
  Menu: { En: 'Menu', Es: 'Menú' },
  Sections: { En: 'Sections', Es: 'Secciones' },
  OpenMenu: { En: 'Open menu', Es: 'Abrir menú' },
  CloseMenu: { En: 'Close menu', Es: 'Cerrar menú' },
  SocialProfiles: { En: 'Social profiles', Es: 'Redes sociales' },

  // home
  ViewGitHub: { En: 'View GitHub', Es: 'Ver GitHub' },
  SeeProjects: { En: 'See projects', Es: 'Ver proyectos' },
  AllSocials: { En: 'All socials', Es: 'Todas las redes' },
  PortraitOf: { En: 'Illustrated portrait of', Es: 'Retrato ilustrado de' },
  About: { En: 'About', Es: 'Sobre mí' },
  FocusAreas: { En: 'Focus areas', Es: 'Áreas de enfoque' },
  WhatIWorkOn: { En: 'What I work on', Es: 'En qué trabajo' },
  LatestProjects: { En: 'Latest projects', Es: 'Últimos proyectos' },
  AllProjects: { En: 'All projects', Es: 'Todos los proyectos' },
  ProjectsAreOn: { En: 'Projects are on', Es: 'Los proyectos están en' },
  TerminalLabel: {
    En: 'Terminal session introducing s4tker',
    Es: 'Sesión de terminal que presenta a s4tker',
  },

  // experiencia
  ExperienceTitle: { En: 'Experience', Es: 'Experiencia' },
  ExperienceLede: {
    En: "Where I'm building, learning and shipping real software.",
    Es: 'Donde construyo, aprendo y entrego software real.',
  },
  Logo: { En: 'logo', Es: 'logo' },
  Active: { En: 'Active', Es: 'Activo' },
  Finished: { En: 'Finished', Es: 'Finalizado' },
  To: { En: 'to', Es: 'a' },
  Present: { En: 'Present', Es: 'Actualidad' },
  CompanyProfiles: { En: 'Company profiles', Es: 'Redes de la empresa' },
  TimeOnTeam: { En: 'Time on the team', Es: 'Tiempo en el equipo' },
  Activities: { En: 'Activities', Es: 'Actividades' },
  ActivitiesEmpty: {
    En: 'Activities and projects from this internship will be listed here as they happen.',
    Es: 'Las actividades y proyectos de estas prácticas se irán listando aquí.',
  },
  TimeAtPosition: { En: 'Time at this position', Es: 'Tiempo en este puesto' },
  Years: { En: 'years', Es: 'años' },
  Months: { En: 'months', Es: 'meses' },
  Days: { En: 'days', Es: 'días' },

  // proyectos
  ProjectsTitle: { En: 'Projects', Es: 'Proyectos' },
  ProjectsLede: {
    En: 'Public repositories from my GitHub, pulled in automatically and sorted by latest activity.',
    Es: 'Repositorios públicos de mi GitHub, cargados automáticamente y ordenados por actividad reciente.',
  },
  LoadingProjects: { En: 'Loading projects', Es: 'Cargando proyectos' },
  GitHubError: {
    En: "Couldn't reach GitHub right now. You can try again or browse the repositories directly.",
    Es: 'No se pudo conectar con GitHub. Puedes reintentar o ver los repositorios directamente.',
  },
  TryAgain: { En: 'Try again', Es: 'Reintentar' },
  OpenGitHub: { En: 'Open GitHub', Es: 'Abrir GitHub' },
  NoRepos: { En: 'No public repositories yet.', Es: 'Todavía no hay repositorios públicos.' },
  AllRepos: { En: 'All repositories on GitHub', Es: 'Todos los repositorios en GitHub' },
  Project: { En: 'project', Es: 'proyecto' },
  Live: { En: 'Live', Es: 'En línea' },
  Updated: { En: 'Updated', Es: 'Actualizado' },
  Created: { En: 'Created', Es: 'Creado' },
  Stars: { En: 'Stars', Es: 'Estrellas' },
  StarsLower: { En: 'stars', Es: 'estrellas' },
  Forks: { En: 'Forks', Es: 'Forks' },
  Topics: { En: 'Topics', Es: 'Temas' },
  Languages: { En: 'Languages', Es: 'Lenguajes' },
  LoadingLanguages: { En: 'Loading languages', Es: 'Cargando lenguajes' },
  NoLanguages: { En: 'No languages detected', Es: 'No se detectaron lenguajes' },
  NoDescription: {
    En: 'No description yet, check the repository for details.',
    Es: 'Aún sin descripción, revisa el repositorio para más detalles.',
  },
  ViewOnGitHub: { En: 'View on GitHub', Es: 'Ver en GitHub' },
  VisitSite: { En: 'Visit site', Es: 'Visitar sitio' },
  ClosePreview: { En: 'Close preview', Es: 'Cerrar vista previa' },

  // skills
  SkillsTitle: { En: 'Skills', Es: 'Habilidades' },
  SkillsCount: { En: 'skills', Es: 'habilidades' },
  SkillsLede: {
    En: 'Technologies and practices I work with, grouped by area.',
    Es: 'Tecnologías y prácticas con las que trabajo, agrupadas por área.',
  },

  // redes
  SocialTitle: { En: 'Social', Es: 'Redes' },
  SocialLede: {
    En: 'Where you can find me. Pick any network to preview the profile.',
    Es: 'Dónde encontrarme. Elige una red para ver el perfil.',
  },
  Profile: { En: 'profile', Es: 'perfil' },
  Followers: { En: 'Followers', Es: 'Seguidores' },
  FollowersLower: { En: 'followers', Es: 'seguidores' },
  Following: { En: 'Following', Es: 'Siguiendo' },
  Repos: { En: 'Repos', Es: 'Repos' },
  FollowingLower: { En: 'following', Es: 'siguiendo' },
  ReposLower: { En: 'repos', Es: 'repos' },
  VisitProfile: { En: 'Visit profile', Es: 'Ver perfil' },
  SendEmail: { En: 'Send email', Es: 'Enviar correo' },
  Copy: { En: 'Copy', Es: 'Copiar' },
  Copied: { En: 'Copied', Es: 'Copiado' },
} satisfies Record<string, Localized>;
