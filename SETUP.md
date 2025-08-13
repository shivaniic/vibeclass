# Recipe Sharing Platform Setup Guide

## Database Setup

### 1. Supabase Project Setup

1. Go to [Supabase](https://supabase.com) and create a new project
2. Enable Email authentication in Authentication > Settings
3. Copy your project URL and API keys

### 2. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
# Get these values from your Supabase project dashboard
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
```

### 3. Database Schema

Run the SQL commands from `database/schema.sql` in your Supabase SQL editor:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `database/schema.sql`
4. Execute the script

This will create:
- Two main tables (profiles and recipes)
- Row Level Security (RLS) policies
- Automatic profile creation trigger
- Performance indexes

### 4. Database Tables Created

- **profiles**: User profiles extending auth.users
  - `id` (UUID, references auth.users)
  - `user_name` (VARCHAR, unique)
  - `full_name` (VARCHAR)
  - `created_at` (TIMESTAMP)
  - `updated_at` (TIMESTAMP)

- **recipes**: Recipe data
  - `id` (UUID, primary key)
  - `created_at` (TIMESTAMP)
  - `user_id` (UUID, references profiles)
  - `title` (VARCHAR)
  - `ingredients` (TEXT)
  - `instructions` (TEXT)
  - `cooking_time` (INTEGER, minutes)
  - `difficulty` (VARCHAR, 'easy'/'medium'/'hard')
  - `category` (VARCHAR)
  - `updated_at` (TIMESTAMP)

### 5. Features Included

- **Authentication**: Email-based auth with Supabase
- **Row Level Security**: Users can only access their own data
- **Automatic Profile Creation**: Profiles created when users sign up
- **Simple Recipe Management**: Basic recipe CRUD operations
- **TypeScript Types**: Full type safety with generated types

### 6. Next Steps

After setting up the database:

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Create authentication pages (login/signup)
4. Build recipe management features
5. Implement search and filtering

## Database Schema Overview

### Core Tables

**profiles**
- Extends Supabase auth.users
- Stores user_name and full_name
- Automatically created on user signup

**recipes**
- Main recipe data (title, ingredients, instructions, etc.)
- Links to user (profile) via user_id
- Simple category field (string)
- Cooking time in minutes
- Difficulty level (easy/medium/hard)

### Security Features

- **Row Level Security (RLS)**: Both tables have RLS enabled
- **User Isolation**: Users can only access their own data
- **Public Recipes**: Anyone can view recipes
- **Private Recipe Management**: Only authors can edit/delete their recipes
- **Automatic Profile Creation**: Trigger creates profile on signup

### Performance Optimizations

- **Indexes**: Created on user_id and created_at columns
- **Efficient Joins**: Optimized for common queries
- **Cascading Deletes**: Proper foreign key relationships
- **Updated Timestamps**: Automatic tracking of changes

## Usage Examples

### Creating a Recipe
```sql
INSERT INTO recipes (user_id, title, ingredients, instructions, cooking_time, difficulty, category)
VALUES ('user-uuid', 'Spaghetti Carbonara', 'pasta, eggs, bacon, cheese', 'Cook pasta...', 30, 'medium', 'Italian');
```

### Getting User's Recipes
```sql
SELECT * FROM recipes WHERE user_id = 'user-uuid' ORDER BY created_at DESC;
```

### Getting All Recipes with Author Info
```sql
SELECT r.*, p.user_name, p.full_name 
FROM recipes r 
JOIN profiles p ON r.user_id = p.id 
ORDER BY r.created_at DESC;
``` 