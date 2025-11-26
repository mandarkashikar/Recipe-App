const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize database
const db = new sqlite3.Database('./recipes.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database schema and seed data
function initializeDatabase() {
  db.serialize(() => {
    // Create recipes table
    db.run(`CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      mode TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL
    )`);

    // Check if database is empty and seed data
    db.get("SELECT COUNT(*) as count FROM recipes", (err, row) => {
      if (err) {
        console.error('Error checking database:', err.message);
      } else if (row.count === 0) {
        seedDatabase();
      }
    });
  });
}

// Seed database with sample recipes
function seedDatabase() {
  const recipes = [
    // QUICK MODE (10 recipes)
    {
      name: "Quick Pasta Carbonara",
      mode: "quick",
      ingredients: "Spaghetti, eggs, bacon, parmesan cheese, black pepper",
      instructions: "1. Cook pasta. 2. Fry bacon. 3. Mix eggs and cheese. 4. Combine all ingredients while pasta is hot."
    },
    {
      name: "5-Minute Scrambled Eggs",
      mode: "quick",
      ingredients: "Eggs, butter, salt, pepper",
      instructions: "1. Beat eggs. 2. Heat butter in pan. 3. Scramble eggs for 2-3 minutes. 4. Season and serve."
    },
    {
      name: "Instant Ramen Upgrade",
      mode: "quick",
      ingredients: "Instant ramen, egg, green onions, soy sauce",
      instructions: "1. Cook ramen. 2. Add soft-boiled egg. 3. Top with green onions. 4. Drizzle soy sauce."
    },
    {
      name: "Avocado Toast",
      mode: "quick",
      ingredients: "Bread, avocado, salt, pepper, lemon, red pepper flakes",
      instructions: "1. Toast bread. 2. Mash avocado. 3. Spread on toast. 4. Season with salt, pepper, and lemon. 5. Sprinkle red pepper flakes."
    },
    {
      name: "Quesadilla",
      mode: "quick",
      ingredients: "Tortillas, cheese, black beans, salsa",
      instructions: "1. Heat pan. 2. Place tortilla, add cheese and beans. 3. Top with second tortilla. 4. Flip and cook until golden. 5. Serve with salsa."
    },
    {
      name: "Greek Yogurt Parfait",
      mode: "quick",
      ingredients: "Greek yogurt, granola, berries, honey",
      instructions: "1. Layer yogurt in bowl. 2. Add granola. 3. Top with berries. 4. Drizzle with honey."
    },
    {
      name: "Tuna Salad Sandwich",
      mode: "quick",
      ingredients: "Canned tuna, mayo, celery, bread, lettuce",
      instructions: "1. Mix tuna with mayo and chopped celery. 2. Toast bread. 3. Add lettuce and tuna mixture. 4. Serve."
    },
    {
      name: "Microwave Baked Potato",
      mode: "quick",
      ingredients: "Potato, butter, sour cream, chives, salt",
      instructions: "1. Poke potato with fork. 2. Microwave for 5-7 minutes. 3. Cut open and add butter, sour cream, chives, and salt."
    },
    {
      name: "Caprese Salad",
      mode: "quick",
      ingredients: "Tomatoes, mozzarella, basil, olive oil, balsamic vinegar",
      instructions: "1. Slice tomatoes and mozzarella. 2. Arrange on plate with basil. 3. Drizzle with olive oil and balsamic."
    },
    {
      name: "Peanut Butter Banana Smoothie",
      mode: "quick",
      ingredients: "Banana, peanut butter, milk, honey, ice",
      instructions: "1. Blend all ingredients. 2. Serve immediately."
    },
    
    // COMFORT MODE (10 recipes)
    {
      name: "Classic Beef Stew",
      mode: "comfort",
      ingredients: "Beef, potatoes, carrots, onions, beef broth, herbs",
      instructions: "1. Brown beef. 2. Add vegetables. 3. Add broth and herbs. 4. Simmer for 2 hours until tender."
    },
    {
      name: "Mac and Cheese",
      mode: "comfort",
      ingredients: "Macaroni, cheddar cheese, milk, butter, flour",
      instructions: "1. Cook pasta. 2. Make cheese sauce. 3. Combine and bake until golden."
    },
    {
      name: "Chicken Pot Pie",
      mode: "comfort",
      ingredients: "Chicken, vegetables, pie crust, cream, herbs",
      instructions: "1. Cook chicken and vegetables. 2. Make filling. 3. Top with crust. 4. Bake until golden."
    },
    {
      name: "Meatloaf",
      mode: "comfort",
      ingredients: "Ground beef, breadcrumbs, eggs, ketchup, onions, garlic",
      instructions: "1. Mix all ingredients. 2. Form into loaf. 3. Top with ketchup. 4. Bake for 1 hour at 350°F."
    },
    {
      name: "Chicken Noodle Soup",
      mode: "comfort",
      ingredients: "Chicken, egg noodles, carrots, celery, onions, chicken broth",
      instructions: "1. Cook chicken. 2. Add vegetables and broth. 3. Simmer. 4. Add noodles and cook until tender."
    },
    {
      name: "Shepherd's Pie",
      mode: "comfort",
      ingredients: "Ground lamb, potatoes, peas, carrots, butter, milk",
      instructions: "1. Cook meat and vegetables. 2. Make mashed potatoes. 3. Layer meat mixture. 4. Top with potatoes. 5. Bake until golden."
    },
    {
      name: "Lasagna",
      mode: "comfort",
      ingredients: "Lasagna noodles, ground beef, ricotta, mozzarella, marinara sauce",
      instructions: "1. Cook noodles. 2. Layer noodles, meat, cheese, and sauce. 3. Repeat layers. 4. Bake for 45 minutes."
    },
    {
      name: "Chili",
      mode: "comfort",
      ingredients: "Ground beef, beans, tomatoes, onions, chili powder, cumin",
      instructions: "1. Brown beef. 2. Add onions. 3. Add beans, tomatoes, and spices. 4. Simmer for 30 minutes."
    },
    {
      name: "Fried Chicken",
      mode: "comfort",
      ingredients: "Chicken pieces, flour, eggs, breadcrumbs, spices, oil",
      instructions: "1. Season chicken. 2. Dredge in flour, egg, then breadcrumbs. 3. Fry until golden and cooked through."
    },
    {
      name: "Pot Roast",
      mode: "comfort",
      ingredients: "Beef roast, potatoes, carrots, onions, beef broth, herbs",
      instructions: "1. Brown roast. 2. Add vegetables and broth. 3. Cook in slow cooker or oven for 3-4 hours until tender."
    },
    
    // HEALTHY MODE (10 recipes)
    {
      name: "Grilled Salmon with Vegetables",
      mode: "healthy",
      ingredients: "Salmon, broccoli, quinoa, lemon, olive oil",
      instructions: "1. Season salmon. 2. Grill salmon. 3. Steam broccoli. 4. Cook quinoa. 5. Serve with lemon."
    },
    {
      name: "Mediterranean Salad Bowl",
      mode: "healthy",
      ingredients: "Mixed greens, chickpeas, feta, olives, tomatoes, olive oil",
      instructions: "1. Prepare vegetables. 2. Mix all ingredients. 3. Drizzle with olive oil. 4. Toss and serve."
    },
    {
      name: "Quinoa Power Bowl",
      mode: "healthy",
      ingredients: "Quinoa, avocado, black beans, corn, lime, cilantro",
      instructions: "1. Cook quinoa. 2. Prepare vegetables. 3. Combine in bowl. 4. Top with avocado and lime."
    },
    {
      name: "Grilled Chicken Breast",
      mode: "healthy",
      ingredients: "Chicken breast, olive oil, lemon, herbs, vegetables",
      instructions: "1. Marinate chicken in olive oil, lemon, and herbs. 2. Grill for 6-8 minutes per side. 3. Serve with grilled vegetables."
    },
    {
      name: "Veggie Stir Fry",
      mode: "healthy",
      ingredients: "Mixed vegetables, tofu, soy sauce, ginger, garlic, sesame oil",
      instructions: "1. Heat oil in wok. 2. Add garlic and ginger. 3. Stir fry vegetables and tofu. 4. Add soy sauce. 5. Serve over rice."
    },
    {
      name: "Baked Cod with Sweet Potato",
      mode: "healthy",
      ingredients: "Cod fillets, sweet potato, asparagus, lemon, herbs",
      instructions: "1. Season cod. 2. Bake cod and sweet potato at 400°F for 15 minutes. 3. Steam asparagus. 4. Serve with lemon."
    },
    {
      name: "Lentil Soup",
      mode: "healthy",
      ingredients: "Lentils, carrots, celery, onions, vegetable broth, spices",
      instructions: "1. Sauté vegetables. 2. Add lentils and broth. 3. Simmer for 30 minutes until lentils are tender. 4. Season and serve."
    },
    {
      name: "Cauliflower Rice Bowl",
      mode: "healthy",
      ingredients: "Cauliflower, chicken, bell peppers, onions, spices",
      instructions: "1. Rice cauliflower. 2. Cook chicken and vegetables. 3. Combine all ingredients. 4. Season and serve."
    },
    {
      name: "Greek Chicken Salad",
      mode: "healthy",
      ingredients: "Chicken, romaine lettuce, cucumbers, tomatoes, olives, feta, olive oil",
      instructions: "1. Grill chicken. 2. Prepare vegetables. 3. Toss with olive oil. 4. Top with chicken and feta."
    },
    {
      name: "Zucchini Noodles with Pesto",
      mode: "healthy",
      ingredients: "Zucchini, basil, pine nuts, parmesan, olive oil, garlic",
      instructions: "1. Spiralize zucchini. 2. Make pesto. 3. Toss zucchini with pesto. 4. Top with parmesan."
    },
    
    // DESSERT MODE (10 recipes)
    {
      name: "Chocolate Lava Cake",
      mode: "dessert",
      ingredients: "Dark chocolate, butter, eggs, sugar, flour",
      instructions: "1. Melt chocolate and butter. 2. Mix with eggs and sugar. 3. Add flour. 4. Bake for 12 minutes."
    },
    {
      name: "Apple Pie",
      mode: "dessert",
      ingredients: "Apples, pie crust, sugar, cinnamon, butter",
      instructions: "1. Prepare apple filling. 2. Fill pie crust. 3. Top with second crust. 4. Bake for 45 minutes."
    },
    {
      name: "Tiramisu",
      mode: "dessert",
      ingredients: "Ladyfingers, mascarpone, coffee, cocoa, eggs, sugar",
      instructions: "1. Soak ladyfingers in coffee. 2. Make mascarpone mixture. 3. Layer in dish. 4. Chill and dust with cocoa."
    },
    {
      name: "Chocolate Chip Cookies",
      mode: "dessert",
      ingredients: "Flour, butter, sugar, eggs, chocolate chips, vanilla",
      instructions: "1. Cream butter and sugar. 2. Add eggs and vanilla. 3. Mix in flour and chocolate chips. 4. Bake for 10-12 minutes."
    },
    {
      name: "Cheesecake",
      mode: "dessert",
      ingredients: "Cream cheese, sugar, eggs, graham crackers, butter",
      instructions: "1. Make crust with graham crackers and butter. 2. Mix cream cheese, sugar, and eggs. 3. Pour over crust. 4. Bake for 1 hour."
    },
    {
      name: "Brownies",
      mode: "dessert",
      ingredients: "Chocolate, butter, sugar, eggs, flour, cocoa powder",
      instructions: "1. Melt chocolate and butter. 2. Mix with sugar and eggs. 3. Add flour and cocoa. 4. Bake for 25 minutes."
    },
    {
      name: "Ice Cream Sundae",
      mode: "dessert",
      ingredients: "Vanilla ice cream, chocolate sauce, whipped cream, cherries, nuts",
      instructions: "1. Scoop ice cream into bowl. 2. Drizzle with chocolate sauce. 3. Top with whipped cream, cherries, and nuts."
    },
    {
      name: "Banana Bread",
      mode: "dessert",
      ingredients: "Bananas, flour, sugar, eggs, butter, baking soda",
      instructions: "1. Mash bananas. 2. Mix all ingredients. 3. Pour into loaf pan. 4. Bake for 1 hour at 350°F."
    },
    {
      name: "Strawberry Shortcake",
      mode: "dessert",
      ingredients: "Strawberries, shortcake biscuits, whipped cream, sugar",
      instructions: "1. Slice strawberries and mix with sugar. 2. Split biscuits. 3. Layer with strawberries and whipped cream."
    },
    {
      name: "Chocolate Mousse",
      mode: "dessert",
      ingredients: "Dark chocolate, heavy cream, eggs, sugar",
      instructions: "1. Melt chocolate. 2. Whip cream. 3. Fold chocolate into cream. 4. Chill for 2 hours before serving."
    }
  ];

  const stmt = db.prepare(`INSERT INTO recipes (name, mode, ingredients, instructions) VALUES (?, ?, ?, ?)`);
  
  recipes.forEach(recipe => {
    stmt.run(recipe.name, recipe.mode, recipe.ingredients, recipe.instructions);
  });
  
  stmt.finalize((err) => {
    if (err) {
      console.error('Error seeding database:', err.message);
    } else {
      console.log('Database seeded with sample recipes');
    }
  });
}

// API Routes

// Get all available modes
app.get('/api/modes', (req, res) => {
  db.all("SELECT DISTINCT mode FROM recipes", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    const modes = rows.map(row => row.mode);
    res.json({ modes });
  });
});

// Get all recipes for a specific mode
app.get('/api/recipe/:mode', (req, res) => {
  const mode = req.params.mode;
  
  db.all("SELECT * FROM recipes WHERE mode = ? ORDER BY name", [mode], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    if (rows.length === 0) {
      res.status(404).json({ error: 'No recipes found for this mode' });
      return;
    }
    
    // Return all recipes
    res.json({ recipes: rows });
  });
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});

