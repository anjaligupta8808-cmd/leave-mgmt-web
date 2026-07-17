import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MsalService } from '@azure/msal-angular';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
 constructor(
 private msal:MsalService,private router:Router
){}



ngOnInit(){

 this.msal.handleRedirectObservable()
 .subscribe({

 next:(result)=>{

   if(result){

    console.log("Login successful");

    this.msal.instance.setActiveAccount(
      result.account
    );

    const targetUrl = typeof result.state === 'string' && result.state.startsWith('/')
      ? result.state
      : '/dashboard/leave-form';

    // this.router.navigate(['/dashboard']);
    this.router.navigateByUrl(targetUrl);
   }

 },

 error:(err)=>{

   console.error(err);

 }

 });

}
}
