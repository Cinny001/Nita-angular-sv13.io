import { Component } from '@angular/core';
import { DeliveryService } from '../../services/delivery.service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-add-delivery',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-delivery.component.html',
  styleUrl: './add-delivery.component.css',
  standalone: true
})
export class AddDeliveryComponent {
  selectedDrink = '';
  sugarLevel = '';
  drinkSize = '';
  name = '';
  phone = '';
  location = '';


  constructor(private deliveryService: DeliveryService) { }

  add() {
    if (this.selectedDrink && this.sugarLevel && this.drinkSize && this.name && this.phone && this.location) {
      this.deliveryService.add({
        id: 0,
        drink: this.selectedDrink,
        sugar: this.sugarLevel,
        size: this.drinkSize,
        name: this.name,
        phone: this.phone,
        location: this.location,

      });
      this.selectedDrink = this.sugarLevel = this.drinkSize = this.name = this.phone = this.location = '';
    }
  }
  clearForm() {
    this.selectedDrink = '';
    this.sugarLevel = '';
    this.drinkSize = '';
    this.name = '';
    this.phone = '';
    this.location = '';
  }
}

