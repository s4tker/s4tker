export type ProjectStatus = 'Published' | 'InProgress' | 'ComingSoon';

export interface Project {
  readonly Name: string;
  readonly Description: string;
  readonly Stack: readonly string[];
  readonly Status: ProjectStatus;
  // ruta dentro de public/, ej. Images/Projects/NoteX.webp
  readonly Image?: string;
  readonly Repository?: string;
  readonly Demo?: string;
}
