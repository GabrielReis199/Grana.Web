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

@Component({
  selector: 'app-list',
  imports: [CardSkeletonComponent, CategoryTagComponent, CardComponent, ButtonComponent],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent implements OnInit {
  private router = inject(Router);

  colorsEmptyList: { id: number; name: string }[] = colorsEmptyList;
  categories: Category[] = categories;

  selectedCategory: Category | null = null;

  allPayments: PaymentData[] = [];
  filteredPayments: PaymentData[] = [];

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    const payments: PaymentData[] = [
      {
        id: 1,
        categoryId: 2,
        description: "Compra de supermercado",
        value: 150.75,
        paymentMethodId: 1,
        createdAt: "2024-01-15T10:30:00.000Z"
      },
      {
        id: 2,
        categoryId: 3,
        description: "Pagamento de conta de luz",
        value: 89.90,
        paymentMethodId: 2,
        createdAt: "2024-01-16T14:20:00.000Z"
      }
    ];

    this.allPayments = payments;
    this.filterPayments();
    this.filterCategories();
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
