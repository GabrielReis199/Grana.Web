import { Component, inject } from '@angular/core';
import { CategoryTagComponent } from '../../../shared/components/category-tag/category-tag.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../../shared/interfaces/category.interface';
import { categories } from '../../../shared/data/categories.data';
import { PaymentMethod } from '../../../shared/interfaces/payment-method.interface';
import { paymentMethods } from '../../../shared/data/payment-methods.data';
import { CreatePaymentForm } from '../../../shared/interfaces/create-payment-form.interface';
import { PaymentsService } from '../payments.service';

@Component({
  selector: 'app-create',
  imports: [CategoryTagComponent, ButtonComponent, ReactiveFormsModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent {
  private formBuilderService = inject(FormBuilder);
  private router = inject(Router);
  private paymentsService = inject(PaymentsService);

  protected form = this.formBuilderService.group({
    categoryId: new FormControl<number | null>(null, [Validators.required]),
    description: new FormControl<string | null>(null, [Validators.required]),
    value: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    paymentMethodId: new FormControl<number | null>(null, [Validators.required]),
  });

  categories: Category[] = categories;
  paymentMethods: PaymentMethod[] = paymentMethods;

  selectedCategory: Category | null = null;
  selectedPaymentMethod: number | null = null;

  onSelectCategory(category: Category) {
    this.selectedCategory = category;
    this.form.patchValue({
      categoryId: category.id
    });
  }

  onSelectPaymentMethod(paymentMethodId: number) {
    this.selectedPaymentMethod = paymentMethodId;
    this.form.patchValue({
      paymentMethodId: paymentMethodId
    });
  }

  isChecked(): boolean {
    return this.selectedPaymentMethod === this.form.value.paymentMethodId;
  }

  goToList() {
    this.router.navigate(['']);
  }

  onSubmit() {
    if (this.form.valid) {
      const formData: CreatePaymentForm = {
        categoryId: this.form.value.categoryId!,
        description: this.form.value.description!,
        value: this.form.value.value!,
        paymentMethodId: this.form.value.paymentMethodId!,
      }

      this.paymentsService.savePayment(formData).subscribe({
        next: () => {
          this.goToList();
        },
        error: (error) => {
          console.error('Erro ao salvar o pagamentos:', error);
          this.goToList();
        }
      });
    }
  }
}
