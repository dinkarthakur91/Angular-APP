import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  activeCategory = 'All';
  categories = ['All', 'Drinks', 'Food'];

  menuItems = [
    { name: 'Copper Lager', type: 'Drinks', detail: 'Crisp, refreshing house lager', price: '₹249', tag: 'HOUSE FAVOURITE' },
    { name: 'Classic Mojito', type: 'Drinks', detail: 'Mint, lime, soda and crushed ice', price: '₹299', tag: 'FRESH & COOL' },
    { name: 'Smoky Old Fashioned', type: 'Drinks', detail: 'A smooth, spirit-forward classic', price: '₹399', tag: 'BARTENDER PICK' },
    { name: 'Loaded Pub Fries', type: 'Food', detail: 'Golden fries, cheese and herbs', price: '₹279', tag: 'GREAT TO SHARE' },
    { name: 'Crispy Chicken Bites', type: 'Food', detail: 'Crunchy bites with house dip', price: '₹349', tag: 'CROWD PLEASER' },
    { name: 'Classic Veg Burger', type: 'Food', detail: 'Grilled patty, fresh lettuce and sauce', price: '₹329', tag: 'PUB CLASSIC' }
  ];

  get filteredItems() {
    return this.activeCategory === 'All'
      ? this.menuItems
      : this.menuItems.filter(item => item.type === this.activeCategory);
  }

  setCategory(category: string) {
    this.activeCategory = category;
  }

  reserveTable() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
