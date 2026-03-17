import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DrugsComponent } from './drugs/drugs.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PatientsComponent } from './patients/patients.component';
import { InvoiceComponent } from './invoice/invoice.component';


const routes: Routes = [
{
    path:'',component:HomeComponent
  },
  {path:'drugs',component:DrugsComponent},
  {path:'login',component:LoginComponent},
  {path:'dashboard',component:DashboardComponent},
  {path:'patients',component:PatientsComponent},
  {path:'invoice',component:InvoiceComponent}
]




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
