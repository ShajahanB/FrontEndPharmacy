import { InvoiceItem } from "./InvoiceItem";

export class Invoice{

patientId:number =0;
patientName: string='';
doctorName:string ='';
items:InvoiceItem[]=[];
totalAmount :number =0;

}