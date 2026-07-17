import { NgModule } from '@angular/core';


import {MatToolbarModule}
from '@angular/material/toolbar';


import {MatSidenavModule}
from '@angular/material/sidenav';


import {MatButtonModule}
from '@angular/material/button';


import {MatIconModule}
from '@angular/material/icon';


import {MatCardModule}
from '@angular/material/card';


import {MatTableModule}
from '@angular/material/table';


import {MatSnackBarModule}
from '@angular/material/snack-bar';


import {MatProgressSpinnerModule}
from '@angular/material/progress-spinner';


@NgModule({

exports:[

MatToolbarModule,

MatSidenavModule,

MatButtonModule,

MatIconModule,

MatCardModule,

MatTableModule,

MatSnackBarModule,

MatProgressSpinnerModule

]

})

export class MaterialModule{}