import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';

export const routes: Routes = [
{
    path:'',

    loadComponent:()=>import(
      './features/login/login'
    )
    .then(
      m=>m.LoginComponent
    )

},



{
    path:'dashboard',

    canActivate:[MsalGuard],

    loadComponent:()=>import(
      './features/dashboard/dashboard'
    )
    .then(
      m=>m.DashboardComponent
    ),


    children:[


        {
            path:'',

            loadComponent:()=>import(
              './features/dashboard/home/home'
            )
            .then(
              m=>m.Home
            )
        },



        {
            path:'leave-form',

            loadComponent:()=>import(
              './features/leave-form/leave-form'
            )
            .then(
              m=>m.LeaveFormComponent
            )

        },



        {
            path:'leave-list',

            loadComponent:()=>import(
              './features/leave-list/leave-list'
            )
            .then(
              m=>m.LeaveList
            )

        },



        {
            path:'approvals',

            loadComponent:()=>import(
              './features/approval-dashboard/approval-dashboard'
            )
            .then(
              m=>m.ApprovalDashboard
            )

        }


    ]

},



{
    path:'**',
    redirectTo:''
}


];