import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import {
  MailOutline,
  LockOutline,
  EyeOutline,
  EyeInvisibleOutline,
  LoginOutline,
  LoadingOutline,
  CheckOutline,
} from '@ant-design/icons-angular/icons';

registerLocaleData(en);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideNzI18n(en_US),
    provideNzIcons([
      MailOutline,
      LockOutline,
      EyeOutline,
      EyeInvisibleOutline,
      LoginOutline,
      LoadingOutline,
      CheckOutline,
    ]),
  ],
};
