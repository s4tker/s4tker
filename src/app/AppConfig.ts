import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  TitleStrategy,
  provideRouter,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { AppRoutes } from './AppRoutes';
import { LocalizedTitleStrategy, MarkDirection } from './Services';

export const AppConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // cambio de vista suave con la api de view transitions
    provideRouter(
      AppRoutes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      withViewTransitions({ skipInitialTransition: true, onViewTransitionCreated: MarkDirection }),
    ),
    { provide: TitleStrategy, useClass: LocalizedTitleStrategy },
  ],
};
