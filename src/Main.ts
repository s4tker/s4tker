import { registerLocaleData } from '@angular/common';
import LocaleEs from '@angular/common/locales/es';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/App';
import { AppConfig } from './app/AppConfig';

// fechas y numeros en español cuando se elige ese idioma
registerLocaleData(LocaleEs);

bootstrapApplication(App, AppConfig).catch((Error) => console.error(Error));
