import { Component, Input, OnInit } from '@angular/core';
import { DrugService } from '../drug.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-drugs',
  templateUrl: './drugs.component.html',
  styleUrl: './drugs.component.css'
})
export class DrugsComponent {

   drugs: any[] = [];
  drug: any = this.resetDrug();
  isEditMode = false;


    message = '';
  constructor(private drugService:DrugService ){}
  
  saveDrug(form: NgForm) {

    this.drugService.saveDrug(this.drug).subscribe(
   {

     next: res=>{
       this.message='Drug Saved Successfully';
       form.resetForm();
     },

     error:err=>{
     console.error(err);
          this.message = 'Failed to save drug.';

     }


   }




    );
   
      


  }

 editDrug(drug: any) {
    this.drug = { ...drug };
  }

 deleteDrug(name: string) {
    this.drugs = this.drugs.filter(d => d.drug_name !== name);
  }

  resetDrug() {
    return {
      id: null,
      drug_name: '',
      drug_manufacturer: '',
      drug_price: null,
      drug_dosage: null,
      drug_quantity: null,
      drug_expirydate: null
    };
  }

  getAllDrug(){

    this.drugService.getAllDrugs().subscribe((data:any[]) =>{

      this.drugs=data;
    });
  }


}
