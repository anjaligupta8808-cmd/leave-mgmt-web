import {
  ApplicationConfig,
  importProvidersFrom
}
  from '@angular/core';


import {
  provideRouter
}
  from '@angular/router';


import {
  provideHttpClient,
  withInterceptorsFromDi
}
  from '@angular/common/http';


import {
  HTTP_INTERCEPTORS
}
  from '@angular/common/http';

import { AuthInterceptor } from './core/auth/auth.interceptor';

import {

  MsalModule,
  MsalService,
  MsalGuard,
  MsalInterceptor,

  MSAL_INSTANCE,
  MSAL_GUARD_CONFIG,
  MSAL_INTERCEPTOR_CONFIG

}
  from '@azure/msal-angular';



import {

  MSALInstanceFactory,
  MSALGuardConfigFactory,
  MSALInterceptorConfigFactory

}

  from './core/auth/msal.config';



import { routes }
  from './app.routes';



export const appConfig: ApplicationConfig = {


  providers: [


    provideRouter(routes),


    provideHttpClient(
      withInterceptorsFromDi()
    ),


    importProvidersFrom(
      MsalModule
    ),



    {

      provide: MSAL_INSTANCE,

      useFactory:
        MSALInstanceFactory

    },


    {

      provide: MSAL_GUARD_CONFIG,

      useFactory:
        MSALGuardConfigFactory

    },


    {

      provide: MSAL_INTERCEPTOR_CONFIG,

      useFactory:
        MSALInterceptorConfigFactory

    },



    {

      provide: HTTP_INTERCEPTORS,

      useClass: AuthInterceptor,

      multi: true

    },


    MsalService,
    MsalGuard


  ]

};