import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DashboardHeaderComponent } from './dashboardHeader/dashboardHeader.component';
import { AnalyticsChartComponent } from './analyticsChart/analyticsChart.component';
import { HorliPreviewComponent } from './horliPreview/horliPreview.component';
import { StatsCardsComponent } from './statsCards/statsCards.component';
import { SubscriptionCardComponent } from './subscriptionCard/subscriptionCard.component';
import { SidebarService } from '../../service/sidebar.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [AnalyticsChartComponent, HorliPreviewComponent, StatsCardsComponent, SubscriptionCardComponent, DashboardHeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent { 
  constructor(public sidebarService: SidebarService) {}
}
