import { Injectable } from "@angular/core";
import {jsPDF} from 'jspdf'

@Injectable({
    providedIn: 'root'
})
export class HorliPDF{

    constructor(){ }

    generateHorliPDF(){
        const doc = new jsPDF()

        doc.text('Hola', 10, 10);
        doc.save('Mi Networking');
    }

}