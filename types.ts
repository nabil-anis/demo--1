export interface NutritionInfo {
  protein: number;
  carbs: number;
  fats: number;
  vitamins: string;
  minerals: string;
  calories: number; // per 100g
}

export interface Ingredient {
  id: number;
  name: string;
  image: string;
  pricePerGram: number;
  nutrition: NutritionInfo;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  features: string[];
  image: string;
}

export interface CustomBarIngredient {
  id: number;
  name: string;
  grams: number;
  pricePerGram: number;
  nutrition: NutritionInfo;
}
