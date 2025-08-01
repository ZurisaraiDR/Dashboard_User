import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SidebarService } from '../../../service/sidebar.service';

@Component({
  selector: 'app-sidebar-footer',
  standalone: true,
  imports: [],
  templateUrl: './sidebar-footer.component.html',
  styleUrl: './sidebar-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarFooterComponent { 

  constructor(public SidebarService: SidebarService) {}

  onMenuClick(){
    if(window.innerWidth <= 800){
      this.SidebarService.close();
    }
  }
}
