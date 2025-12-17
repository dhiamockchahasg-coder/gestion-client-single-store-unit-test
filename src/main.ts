import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Vérifiez que le chemin est correct

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));