import { Component, OnInit } from '@angular/core';
import { Patient } from '../../Patient';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientsService } from '../patients.service';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.css'
})
export class PatientsComponent implements OnInit {

patientForm: FormGroup;
patient: Patient[] = [];
  isEditMode = false;
  selectedpatientId: number | null = null;



constructor(private fb: FormBuilder,private patientService: PatientsService) { 
    this.patientForm = this.fb.group({
       patient_id:['', Validators.required],
       patient_name: ['', Validators.required],
      patient_mobile: ['', Validators.required],
      patient_age: [0, [Validators.required, Validators.min(1)]],
      remarks:['',Validators.required]
    });
  }
  ngOnInit(): void {
    this.loadPatients();
  }

loadPatients() {
    this.patientService.getPatients().subscribe(data => this.patient = data);
  }
  


 


  onDelete(id: number) {

    this.selectedpatientId = id;
    console.log(this.selectedpatientId);
    //this.patientService.deletePatient(this.selectedpatientId);
    this.patientService.deletePatient(this.selectedpatientId).subscribe({
    next: (response) => {
      console.log('Patient deleted successfully:', response);
      // Optionally refresh your list after deletion
      this.loadPatients();
    },
    error: (error) => {
      console.error('Error deleting patient:', error);
    }
  });
   
  }



  


  onSubmit() {

    if(this.patientForm.invalid)
       return;
    const formValue = this.patientForm.value;
    console.log(formValue);

    const newPatient = {
     patient_id:formValue.patient_id ,
  patient_name: formValue.patient_name,
  patient_mobile: formValue.patient_mobile,
  patient_age: formValue.patient_age,
  price:formValue.price,
  remarks:formValue.remarks
};


    if(this.isEditMode && this.selectedpatientId!=null){
 this.patientService.updatePatient(this.selectedpatientId,formValue).subscribe(() => {
        this.loadPatients();
        this.cancelEdit();

     // this.patients[this.selectedpatientId]=this.patientForm.value;
     // this.cancelEdit();
 });
    } else {
      this.patientService.addPatient(newPatient).subscribe(()=>{
        this.loadPatients();
        this.patientForm.reset();
      })
    }

   





    
  }


cancelEdit() {
    this.isEditMode = false;
    this.selectedpatientId = null;
    this.patientForm.reset();
  }


//  onEdit(patient: Patient) {
//     this.selectedpatientId = patient.patient_id;
//     this.isEditMode = true;
//     this.patientForm.patchValue(patient);
//   }

  onEdit(patient: Patient) {
  this.isEditMode = true;
  this.selectedpatientId = patient.patient_id;
  this.patientForm.patchValue({
    patient_id: patient.patient_id,
    patient_name: patient.patient_name,
    patient_mobile: patient.patient_mobile,
    patient_age: patient.patient_age,
    remarks:patient.remarks
  });
}

  







  

}
