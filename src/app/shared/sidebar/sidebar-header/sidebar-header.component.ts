import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SidebarService } from '../../../service/sidebar.service';

@Component({
  selector: 'app-sidebar-header',
  standalone: true,
  imports: [],
  templateUrl: './sidebar-header.component.html',
  styleUrl: './sidebar-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarHeaderComponent {
  constructor(public sidebarService: SidebarService) {}

  closeSidebar() {
    this.sidebarService.close();
  }
}
