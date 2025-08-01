import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { statsData } from './statsData';

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statsCards.component.html',
  styleUrl: './statsCards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsCardsComponent { 
  stats = statsData;
}
