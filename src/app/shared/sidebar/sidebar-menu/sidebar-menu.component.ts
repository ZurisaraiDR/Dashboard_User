import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SidebarService } from '../../../service/sidebar.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-menu',
  standalone: true,
  imports: [
    RouterModule
  ],
  templateUrl: './sidebar-menu.component.html',
  styleUrl: './sidebar-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarMenuComponent {
  constructor(public sidebarService: SidebarService) {}

  onMenuClick() {
    if (window.innerWidth <= 800) {
      this.sidebarService.close();
    }
  }
}
