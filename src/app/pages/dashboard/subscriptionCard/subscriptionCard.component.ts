import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

@Component({
  selector: 'app-subscription-card',
  standalone: true,
  imports: [ConfirmDialogModule, ButtonModule],
  providers: [ConfirmationService],
  templateUrl: './subscriptionCard.component.html',
  styleUrl: './subscriptionCard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubscriptionCardComponent {
  constructor(private confirmationService: ConfirmationService) {}

  // confirm1(event: Event) {
  //   this.confirmationService.confirm({
  //     target: event.target as EventTarget,
  //     message: '¿Seguro de querer cambiar tu plan?',
  //     header: 'Cambiar Plan Actual',
  //     icon: 'pi pi-exclamation-triangle',
  //     acceptIcon: 'none',
  //     rejectIcon: 'none',
  //     acceptLabel: 'Si',
  //     rejectLabel: 'No',
  //   });
  // }

  confirm2(event: Event) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: '¿Seguro de querer cancelar tu plan?',
      header: 'Cancelar Plan',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass: 'custom-danger-btn',
      rejectButtonStyleClass: 'custom-cancel-btn',
      acceptIcon: 'none',
      rejectIcon: 'none',
      acceptLabel: 'Si',
      rejectLabel: 'No',
    });
  }
}
