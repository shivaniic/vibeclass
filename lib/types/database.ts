export type RecipeDifficulty = 'easy' | 'medium' | 'hard';

export interface Profile {
  id: string;
  user_name: string;
  full_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Recipe {
  id: string;
  created_at: string;
  user_id: string;
  title: string;
  description?: string;
  ingredients: string;
  cooking_time?: number; // in minutes
  difficulty: RecipeDifficulty;
  category?: string;
  instructions: string;
  updated_at: string;
}

// Extended types for API responses
export interface RecipeWithAuthor extends Recipe {
  author: Profile;
}

export interface RecipeFormData {
  title: string;
  description?: string;
  ingredients: string;
  cooking_time?: number;
  difficulty: RecipeDifficulty;
  category?: string;
  instructions: string;
}

// Database enums for Supabase
export const RECIPE_DIFFICULTIES: RecipeDifficulty[] = ['easy', 'medium', 'hard'];

// Utility types
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>;
      };
      recipes: {
        Row: Recipe;
        Insert: Omit<Recipe, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Recipe, 'id' | 'created_at' | 'updated_at'>>;
      };
    };
  };
}; 