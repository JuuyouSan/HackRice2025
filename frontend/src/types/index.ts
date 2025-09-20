export interface FoodItem {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    imageUrl: string;
    expiryDate?: string;
  }
  
  export interface RecipeSuggestion {
    id: string;
    title: string;
    description: string;
    ingredients: string[];
    instructions: string[];
  }