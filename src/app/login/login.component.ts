import { Component } from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButton } from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';



@Component({
  
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
  
})
export class LoginComponent {



  saveDetails(value:any):void{
    console.log(value);
  }
  

}
