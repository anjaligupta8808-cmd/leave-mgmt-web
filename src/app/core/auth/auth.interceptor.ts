import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { MsalService } from '@azure/msal-angular';
import { Observable, from } from 'rxjs';
import { catchError, mergeMap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private msal: MsalService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const isProtectedApi =
      req.url.startsWith(environment.api.leaveApi) || req.url.startsWith(environment.api.approvalApi);

    if (!isProtectedApi || req.headers.has('Authorization')) {
      return next.handle(req);
    }

    const account = this.msal.instance.getActiveAccount() ?? this.msal.instance.getAllAccounts()[0];

    if (!account) {
      console.warn('No active MSAL account available for protected API request.', req.url);
      return next.handle(req);
    }

    return from(
      this.msal.instance.acquireTokenSilent({
        account,
        scopes: environment.scopes,
      })
    ).pipe(
      mergeMap((result: { accessToken: string }) => {
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${result.accessToken}`,
          },
        });

        return next.handle(authReq);
      }),
      catchError((error) => {
        console.warn('Silent token acquisition failed; letting the request continue without a header.', error);
        return next.handle(req);
      })
    );
  }
}
