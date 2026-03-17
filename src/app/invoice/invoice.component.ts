import { Component } from '@angular/core';
import { InvoiceService } from '../invoice.service';
import{InvoiceItem}from '../../InvoiceItem';
import { Invoice } from '../../Invoice';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})
export class InvoiceComponent {

invoice:Invoice=new Invoice();

newItem:InvoiceItem=new InvoiceItem();

constructor( private invoiceService:InvoiceService ){}

fetchDrug(){

  if(!this.newItem.drugName) return;

  this.invoiceService.getDrugByName(this.newItem.drugName).subscribe(
  
    {

       next:(res)=>{
          this.newItem.price=res.drug_price/res.perStrip;
        this.calculateTotal();


       },

       error:()=>{
        alert('Drug not found');
       }


    }




  );


 

}

calculateTotal(){

  this.newItem.total=this.newItem.quantity*this.newItem.price;

}

remainingDrugEntry(){
  

}

addItem(){
  this.invoice.items.push({...this.newItem});
  this.updateInvoiceTotal();
  this.newItem=new InvoiceItem();

}

updateInvoiceTotal(){
  this.invoice.totalAmount=this.invoice.items.reduce((sum,item)=>sum + item.total,0 );
}


saveInvoice(){

  this.invoiceService.createInvoice(this.invoice)

  .subscribe(
   {
    
    next:(res)=>{
    alert('Invoice Saved Successfully');
this.invoice=new Invoice();
this.newItem=new InvoiceItem();

    },

    error:() =>alert('Error saving invoice'),




   }




  );


}


}
 