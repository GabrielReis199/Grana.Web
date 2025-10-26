import { Component } from '@angular/core';
import { CardSkeletonComponent } from '../../../shared/components/card-skeleton/card-skeleton.component';
import { colorsEmptyList } from '../../../shared/data/colors-empty-list.data';

@Component({
  selector: 'app-list',
  imports: [CardSkeletonComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent {
  colorsEmptyList: { id: number; name: string }[] = colorsEmptyList;
}
