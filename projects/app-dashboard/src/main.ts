import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from './app/config/app.config';
import { App } from './app/root/app';
import { BootstrapService } from './app/core/services/bootstrap.service';


bootstrapApplication(App, appConfig)
  .then( appRef => appRef.injector.get(BootstrapService) )
  .catch((err) => console.error(err));



