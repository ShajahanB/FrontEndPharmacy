import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { DrugService } from './drug.service';
import { Drug } from '../Drug';


@Component({
  
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'My New Hospital';



  displayedColumns: string[] = ['name', 'quantity', 'expiry'];

  dataSource:Drug[]=[];

  constructor(private service:DrugService){


  }
  
  
  ngOnInit(): void {

  
 this.service.getAllDrugs().subscribe(data => {
  this.dataSource = data;
});
 console.log(this.dataSource);
 //alert(this.dataSource);


 


  }



  //displayedColumns: string[] = ['name', 'quantity', 'expiry'];

  //drugData:Drug[]=[];
  //drugData = [
  //  { name: 'Paracetamol', quantity: 100, expiry: '2025-06-30' },
  //  { name: 'Amoxicillin', quantity: 20, expiry: '2024-12-15' },
   // { name: 'Ibuprofen', quantity: 0, expiry: '2025-03-10' },
  //];






  
}
