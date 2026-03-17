import { Component, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import { MaterialModule } from './material/material.module';
import { HttpClientModule } from '@angular/common/http';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { PatientsComponent } from './patients/patients.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DrugsComponent } from './drugs/drugs.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatListModule } from '@angular/material/list';
import { ReactiveFormsModule } from '@angular/forms';
import { InvoiceComponent } from './invoice/invoice.component';
import { DoctorComponent } from './doctor/doctor.component';












@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    SidebarComponent,
    PatientsComponent,
    DashboardComponent,
    DrugsComponent,
    InvoiceComponent,
    DoctorComponent
  
    
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    
     FormsModule,
     MaterialModule,
     HttpClientModule,
     MatSidenavModule,
     MatMenuModule,
     MatToolbarModule,
      MatButtonModule,
      MatIconModule ,
       MatListModule,
       ReactiveFormsModule



     
     
     
     
     
     
     
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    provideAnimationsAsync(),
  
    HttpClientModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { 


  
}
