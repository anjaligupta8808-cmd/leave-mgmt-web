import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MsalService } from '@azure/msal-angular';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  constructor(
    private msal: MsalService,
    private router: Router
  ) {}

  ngOnInit() {
    const accounts = this.msal.instance.getAllAccounts();
    if (accounts && accounts.length > 0) {
      this.msal.instance.setActiveAccount(accounts[0]);
      // this.router.navigate(['/dashboard']);
      this.router.navigate(['/dashboard/leave-form']);
    }
  }

  login() {
    this.msal.loginRedirect({ scopes: environment.scopes });
  }
}