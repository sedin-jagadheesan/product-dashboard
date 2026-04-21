import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product.model';
import { PRODUCTS } from '../../data/mock-data';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,FormsModule,ProductCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  // Signals for state
  products = signal<Product[]>(PRODUCTS);
  searchTerm = signal('');
  sortBy = signal<'name' | 'price' | 'rating'>('name');
  sortOrder = signal<'asc' | 'desc'>('asc');
  filterStock = signal<'all' | 'in-stock' | 'out-of-stock'>('all');

 
  filteredProducts = computed(() => {
    let result = [...this.products()];

    const term = this.searchTerm().toLowerCase();
    if (term) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      );
    }

    
    const stockMode = this.filterStock();
    if (stockMode === 'in-stock') {
      result = result.filter(p => p.stockCount > 0);
    } else if (stockMode === 'out-of-stock') {
      result = result.filter(p => p.stockCount === 0);
    }

    
    const field = this.sortBy();
    const order = this.sortOrder();
    
    result.sort((a, b) => {
      let valA = a[field];
      let valB = b[field];
      
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  });

  
  categories = computed(() => {
    const cats = this.products().map(p => p.category);
    return ['All', ...new Set(cats)];
  });

  updateSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  setSort(field: 'name' | 'price' | 'rating') {
    if (this.sortBy() === field) {
      this.sortOrder.update(o => o === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortBy.set(field);
      this.sortOrder.set('asc');
    }
  }
}
