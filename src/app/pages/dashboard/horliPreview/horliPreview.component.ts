import { ChangeDetectionStrategy, Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';
import { DotLottie } from '@lottiefiles/dotlottie-web';

import { HorliPDF } from '../../../service/horliPDF.service';

@Component({
  selector: 'app-horli-preview',
  standalone: true,
  imports: [TieredMenuModule, ButtonModule],
  templateUrl: './horliPreview.component.html',
  styleUrl: './horliPreview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorliPreviewComponent implements OnInit, AfterViewInit {
  hasDocument = false; // esto falta automatizacion para que lo detecte pues automaticamente jsjsjs -> con una señal más facil
  items: MenuItem[] | undefined;
  horliPDF: HorliPDF

  // esto para que no de error la animación
  constructor( @Inject(PLATFORM_ID) private platformId: Object) {
    this.horliPDF = new HorliPDF();
  }

  ngOnInit() {
    this.items = [
      {
        label: 'Editar',
        icon: 'pi pi-file-edit',
        command: () => {}
      },
      {
        separator: true,
      },
      {
        label: 'Descargar',
        icon: 'pi pi-download',
        command: () => {
          this.horliPDF.generateHorliPDF();
        }
      },
      {
        separator: true,
      },
      {
        label: 'Compartir',
        icon: 'pi pi-share-alt',
        command: () => {}
      },
    ];
  }


ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadAnimation();
    }
  }

  private loadAnimation() {
    if (!this.hasDocument) {
      const canvas = document.querySelector('#dotlottie-canvas') as HTMLCanvasElement | null;
      if (canvas) {
        const dotLottie = new DotLottie({
          autoplay: true,
          loop: true,
          canvas: canvas,
          src: 'https://lottie.host/d947ef97-a4bf-44e0-bd1d-f2371642680b/0uw5UHhgIp.lottie'
        });
      }
    }
  }

}
