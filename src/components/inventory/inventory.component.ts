
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { InventoryItem } from '../../models';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
})
export class InventoryComponent {
  dataService = inject(DataService);
  // Fix: Explicitly type `fb` as `FormBuilder` to resolve type inference issues.
  fb: FormBuilder = inject(FormBuilder);
  inventory = this.dataService.inventory;

  isAddModalOpen = signal(false);
  itemForm!: FormGroup;

  constructor() {
    this.initItemForm();
  }

  initItemForm(): void {
    this.itemForm = this.fb.group({
      name: ['', Validators.required],
      category: ['Medication', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0)]],
      reorderLevel: [10, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]]
    });
  }
  
  openAddModal(): void {
    this.initItemForm();
    this.isAddModalOpen.set(true);
  }

  closeAddModal(): void {
    this.isAddModalOpen.set(false);
  }

  onAddItemSubmit(): void {
    if (this.itemForm.invalid) {
      return;
    }
    this.dataService.addInventoryItem(this.itemForm.value);
    this.closeAddModal();
  }

  isLowStock(item: InventoryItem): boolean {
    return item.quantity <= item.reorderLevel;
  }
}
