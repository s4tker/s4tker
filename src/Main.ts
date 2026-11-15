import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/App';
import { AppConfig } from './app/AppConfig';

bootstrapApplication(App, AppConfig).catch((Error) => console.error(Error));
