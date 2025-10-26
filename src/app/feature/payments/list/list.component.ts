import { Component, inject, OnInit } from '@angular/core';
import { CardSkeletonComponent } from '../../../shared/components/card-skeleton/card-skeleton.component';
import { colorsEmptyList } from '../../../shared/data/colors-empty-list.data';
import { CategoryTagComponent } from '../../../shared/components/category-tag/category-tag.component';
import { categories } from '../../../shared/data/categories.data';
import { Category } from '../../../shared/interfaces/category.interface';
import { PaymentData } from '../../../shared/interfaces/payment-data.interface';
import { CardComponent } from '../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { Router } from '@angular/router';
import { PaymentsService } from '../payments.service';

@Component({
  selector: 'app-list',
  imports: [CardSkeletonComponent, CategoryTagComponent, CardComponent, ButtonComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent implements OnInit {
  private router = inject(Router);
  private paymentsService = inject(PaymentsService);

  colorsEmptyList: { id: number; name: string }[] = colorsEmptyList;
  categories: Category[] = categories;

  selectedCategory: Category | null = null;

  allPayments: PaymentData[] = [];
  filteredPayments: PaymentData[] = [];

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    this.paymentsService.getPayments().subscribe({
      next: (payments) => {
        this.allPayments = payments;
        this.filterPayments();
        this.filterCategories();
      },
      error: (error) => {
        console.error('Erro ao carregar pagamentos:', error);
      }
    });
  }

  onSelectCategory(category: Category) {
    this.selectedCategory = this.selectedCategory === category ? null : category;
    this.filterPayments();
  }

  filterPayments() {
    this.filteredPayments = this.allPayments.filter(
      p => this.selectedCategory === null || p.categoryId === this.selectedCategory?.id
    );
  }

  filterCategories() {
    this.categories = this.categories.filter(c => 
      this.allPayments.some(p => p.categoryId === c.id)
    );
  }

  goToCreate() {
    this.router.navigate(['/create']);
  }
}
