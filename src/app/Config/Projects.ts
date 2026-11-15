import { Project } from '../Models';

export const Projects: readonly Project[] = [
  {
    Name: 'Stack4X',
    Description: 'Project in development. Details, stack and repository will be published soon.',
    Stack: [],
    Status: 'ComingSoon',
  },
  {
    Name: 'NoteX',
    Description: 'Minimal notes workspace.',
    Stack: ['JavaScript'],
    Status: 'Published',
    Repository: 'https://github.com/s4tker/NoteX',
  },
  {
    Name: 'FocusTimerApp',
    Description: 'Focus timer.',
    Stack: ['JavaScript'],
    Status: 'Published',
    Repository: 'https://github.com/s4tker/FocusTimerApp',
  },
  {
    Name: 'Xcalc',
    Description: 'Basic math engine.',
    Stack: ['JavaScript', 'CSS'],
    Status: 'Published',
    Repository: 'https://github.com/s4tker/Xcalc',
  },
  {
    Name: 'PeruConnect',
    Description: 'Web platform simulation to connect tourism entrepreneurs in Peru.',
    Stack: ['HTML', 'CSS', 'JavaScript'],
    Status: 'Published',
    Repository: 'https://github.com/s4tker/PeruConnect',
  },
];
