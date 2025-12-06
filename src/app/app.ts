import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css' 
})
export class App {
  title: string = "Order Card";
  recipeName: string = 'Fried Chicken';
  order: number = 5;
  mainIngredients: string = 'Chicken, Flour, Oil, Spices';


  updates(newRecipeNameInput: HTMLInputElement, newOrderInput: HTMLInputElement, newMainIngredientsInput: HTMLInputElement) {
    this.recipeName = newRecipeNameInput.value;
    this.order = Number(newOrderInput.value);
    this.mainIngredients = newMainIngredientsInput.value;

    newRecipeNameInput.value = '';
    newOrderInput.value = '';
    newMainIngredientsInput.value = '';
  }
}