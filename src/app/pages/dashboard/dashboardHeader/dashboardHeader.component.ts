import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { interval, Subscription } from 'rxjs';
import { SidebarService } from '../../../service/sidebar.service';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboardHeader.component.html',
  styleUrl: './dashboardHeader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHeaderComponent {
  formated: string;
  currentTime: string;
  private timeSuscription!: Subscription;

  constructor(
    public sidebarService: SidebarService,
    @Inject(PLATFORM_ID) private platformId: Object,
    //en vez de cambiar el changeDetection.OnPush -> se ejecuta la detección de cambios cada que haya uno, en este caso los minutos y así
    //Angular manipula el DOM 
    private cdr: ChangeDetectorRef
  ) {
    const fecha = new Date();
    this.formated = this.getFormated(fecha);
    this.currentTime = this.getCurrentTime(fecha);
  }

  // intervalo para cambio de los minutos y aja
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.timeSuscription = interval(1000).subscribe(() => {
        const now = new Date();
        this.currentTime = this.getCurrentTime(now);
        //marca la deteccion de cambios y que debe de ser renderizada
        this.cdr.markForCheck();
      });
    }
  }

  OnDestroy() {
    if (this.timeSuscription) {
      this.timeSuscription.unsubscribe();
    }
  }

  // funcion para darle formato a la fecha
  getFormated(fecha: Date): string {
    const dias = [
      'Domingo',
      'Lunes',
      'Martes',
      'Miércoles',
      'Jueves',
      'Viernes',
      'Sábado',
    ];
    const meses = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ];
    const diaSemana = dias[fecha.getDay()];
    const dia = fecha.getDate().toString().padStart(2, '0');
    const mes = meses[fecha.getMonth()];
    const anio = fecha.getFullYear();
    return `${diaSemana} ${dia} de ${mes} de ${anio}`;
  }

  // funcion para obtener la hora y minutos
  getCurrentTime(fecha: Date): string {
    const hours = fecha.getHours().toString().padStart(2, '0');
    const minutes = fecha.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  toggleSidebar() {
    this.sidebarService.toggle();
  }
}
