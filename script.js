// Expanded recipe database with diverse ingredients and dish types
const recipes = [
    // Pasta dishes
    {
        name: "Creamy Tomato Pasta",
        description: "Rich and comforting pasta dish with a velvety tomato sauce.",
        ingredients: ["tomatoes", "pasta", "cream", "garlic", "onion"],
        category: "pasta",
        tip: "Save some pasta water to add to your sauce for creaminess!"
    },
    {
        name: "Pasta Carbonara",
        description: "Creamy pasta with eggs, cheese, and black pepper - a vegetarian version.",
        ingredients: ["pasta", "eggs", "cheese", "mushrooms", "black pepper"],
        category: "pasta",
        tip: "Toss the pasta off the heat to prevent the eggs from scrambling!"
    },
    {
        name: "Pasta Primavera",
        description: "Colorful pasta dish loaded with fresh seasonal vegetables.",
        ingredients: ["pasta", "tomatoes", "zucchini", "peppers", "cheese"],
        category: "pasta",
        tip: "Cook vegetables separately to maintain their individual textures!"
    },
    {
        name: "Pasta with Tomato Sauce",
        description: "Simple yet satisfying pasta with a classic tomato sauce.",
        ingredients: ["pasta", "tomatoes", "garlic", "olive oil", "basil"],
        category: "pasta",
        tip: "Simmer the sauce for at least 30 minutes to develop depth of flavor!"
    },
    // Pizza & Italian
    {
        name: "Classic Margherita Pizza",
        description: "A timeless Italian favorite with fresh tomatoes, mozzarella, and basil.",
        ingredients: ["tomatoes", "cheese", "flour", "olive oil", "basil"],
        category: "pizza",
        tip: "Let the dough rest at room temperature for better flavor!"
    },
    {
        name: "Tomato Basil Bruschetta",
        description: "Classic Italian appetizer with fresh tomatoes, basil, and garlic on toasted bread.",
        ingredients: ["tomatoes", "basil", "bread", "garlic", "olive oil"],
        category: "appetizer",
        tip: "Dice tomatoes small and let them marinate for 30 minutes before serving!"
    },
    // Salads
    {
        name: "Caprese Salad",
        description: "Fresh and light Italian salad combining tomatoes, mozzarella, and basil.",
        ingredients: ["tomatoes", "cheese", "basil", "olive oil", "balsamic"],
        category: "salad",
        tip: "Use room temperature ingredients for the best flavor!"
    },
    {
        name: "Greek Salad",
        description: "Crisp and refreshing Mediterranean salad with fresh vegetables and feta.",
        ingredients: ["tomatoes", "cucumber", "olives", "feta cheese", "olive oil"],
        category: "salad",
        tip: "Chill the vegetables before serving for extra crispness!"
    },
    {
        name: "Caesar Salad",
        description: "Classic romaine salad with creamy dressing, croutons, and parmesan.",
        ingredients: ["lettuce", "cheese", "bread", "eggs", "lemon"],
        category: "salad",
        tip: "Make the dressing fresh for the best flavor!"
    },
    // Sandwiches
    {
        name: "Grilled Cheese Sandwich",
        description: "Comfort food classic with melted cheese between crispy bread.",
        ingredients: ["cheese", "bread", "butter"],
        category: "sandwich",
        tip: "Cook on medium-low heat for perfectly melted cheese without burning!"
    },
    {
        name: "Chicken Club Sandwich",
        description: "Classic sandwich with grilled chicken, lettuce, tomatoes, and mayo.",
        ingredients: ["chicken", "lettuce", "tomatoes", "bread", "mayonnaise"],
        category: "sandwich",
        tip: "Toast the bread for extra crunch and grill the chicken to perfection!"
    },
    // Soups
    {
        name: "Tomato Soup",
        description: "Creamy and warming soup perfect for any season.",
        ingredients: ["tomatoes", "onion", "garlic", "cream", "basil"],
        category: "soup",
        tip: "Roast the tomatoes first to deepen the flavor!"
    },
    {
        name: "Chicken Noodle Soup",
        description: "Hearty and comforting soup with tender chicken and vegetables.",
        ingredients: ["chicken", "noodles", "carrots", "celery", "onion"],
        category: "soup",
        tip: "Use homemade stock for the richest flavor!"
    },
    {
        name: "Minestrone Soup",
        description: "Classic Italian vegetable soup with beans and pasta.",
        ingredients: ["tomatoes", "beans", "pasta", "zucchini", "carrots"],
        category: "soup",
        tip: "Let it simmer slowly to develop complex flavors!"
    },
    // Main dishes
    {
        name: "Chicken Parmesan",
        description: "Breaded chicken topped with marinara sauce and melted cheese.",
        ingredients: ["chicken", "cheese", "tomatoes", "breadcrumbs", "pasta"],
        category: "main",
        tip: "Pound the chicken to an even thickness for consistent cooking!"
    },
    {
        name: "Chicken Stir Fry",
        description: "Quick and flavorful Asian-inspired dish with tender chicken and vegetables.",
        ingredients: ["chicken", "peppers", "onion", "garlic", "soy sauce"],
        category: "main",
        tip: "Cut the chicken thinly and cook over high heat for best results!"
    },
    {
        name: "Salmon with Vegetables",
        description: "Healthy and delicious baked salmon with roasted seasonal vegetables.",
        ingredients: ["salmon", "broccoli", "carrots", "lemon", "olive oil"],
        category: "main",
        tip: "Don't overcook the salmon - it should be slightly pink in the center!"
    },
    {
        name: "Vegetable Curry",
        description: "Aromatic and spicy curry with mixed vegetables in a rich coconut sauce.",
        ingredients: ["potatoes", "carrots", "peppers", "coconut milk", "curry powder"],
        category: "main",
        tip: "Toast the spices before adding to enhance their flavor!"
    },
    // Mexican/Tex-Mex
    {
        name: "Tomato and Cheese Quesadilla",
        description: "Quick and easy Mexican-inspired dish with melted cheese and tomatoes.",
        ingredients: ["cheese", "tomatoes", "tortilla", "onion", "cilantro"],
        category: "mexican",
        tip: "Use a combination of cheeses for better flavor and meltability!"
    },
    {
        name: "Chicken Tacos",
        description: "Flavorful tacos with seasoned chicken, fresh vegetables, and salsa.",
        ingredients: ["chicken", "tortilla", "tomatoes", "lettuce", "cheese"],
        category: "mexican",
        tip: "Warm the tortillas before serving for the best texture!"
    },
    {
        name: "Guacamole",
        description: "Fresh and creamy avocado dip perfect for dipping or spreading.",
        ingredients: ["avocado", "tomatoes", "onion", "lime", "cilantro"],
        category: "appetizer",
        tip: "Add the lime juice immediately to prevent browning!"
    },
    // Asian dishes
    {
        name: "Fried Rice",
        description: "Classic Asian dish with rice, vegetables, eggs, and savory seasonings.",
        ingredients: ["rice", "eggs", "carrots", "peas", "soy sauce", "oil"],
        category: "asian",
        tip: "Use day-old cold rice for the best texture!"
    },
    {
        name: "Lemon Rice",
        description: "Tangy and aromatic South Indian rice dish with lemon and spices.",
        ingredients: ["rice", "lemon", "oil", "mustard seeds", "curry leaves"],
        category: "indian",
        tip: "Add lemon juice at the end to preserve its fresh flavor!"
    },
    {
        name: "Lemon Herb Rice",
        description: "Flavorful rice dish with fresh lemon, herbs, and olive oil.",
        ingredients: ["rice", "lemon", "olive oil", "herbs", "garlic"],
        category: "rice",
        tip: "Zest the lemon before juicing for extra flavor!"
    },
    {
        name: "Chicken Teriyaki",
        description: "Sweet and savory Japanese-style chicken glazed with teriyaki sauce.",
        ingredients: ["chicken", "soy sauce", "ginger", "garlic", "rice"],
        category: "asian",
        tip: "Let the sauce reduce until it's thick and glossy!"
    },
    {
        name: "Vegetable Spring Rolls",
        description: "Crispy rolls filled with fresh vegetables and served with dipping sauce.",
        ingredients: ["carrots", "cabbage", "peppers", "wrappers", "soy sauce"],
        category: "appetizer",
        tip: "Keep the wrappers covered to prevent them from drying out!"
    },
    // Baked dishes
    {
        name: "Cheesy Baked Tomatoes",
        description: "Oven-baked tomatoes topped with melted cheese and herbs.",
        ingredients: ["tomatoes", "cheese", "breadcrumbs", "herbs", "garlic"],
        category: "baked",
        tip: "Choose ripe but firm tomatoes that hold their shape when baked!"
    },
    {
        name: "Cheese and Tomato Tart",
        description: "Elegant tart with a flaky crust, creamy cheese, and fresh tomatoes.",
        ingredients: ["cheese", "tomatoes", "pastry", "eggs", "herbs"],
        category: "baked",
        tip: "Pre-bake the crust to prevent a soggy bottom!"
    },
    {
        name: "Chicken Lasagna",
        description: "Layered Italian casserole with pasta, cheese, chicken, and tomato sauce.",
        ingredients: ["pasta", "cheese", "tomatoes", "chicken", "onion"],
        category: "baked",
        tip: "Let it rest for 15 minutes before cutting for clean slices!"
    },
    // Rice dishes
    {
        name: "Stuffed Tomatoes",
        description: "Hollowed tomatoes filled with a savory rice and cheese mixture.",
        ingredients: ["tomatoes", "rice", "cheese", "herbs", "onion"],
        category: "rice",
        tip: "Scoop out the seeds carefully to avoid breaking the tomato shell!"
    },
    {
        name: "Risotto",
        description: "Creamy Italian rice dish cooked slowly with broth and cheese.",
        ingredients: ["rice", "cheese", "onion", "broth", "butter"],
        category: "rice",
        tip: "Add the broth gradually and stir constantly for the creamiest texture!"
    },
    // Other dishes
    {
        name: "Tomato and Mozzarella Skewers",
        description: "Fun appetizer with cherry tomatoes, mozzarella balls, and basil.",
        ingredients: ["tomatoes", "cheese", "basil", "olive oil", "balsamic"],
        category: "appetizer",
        tip: "Use a variety of tomato sizes for visual interest!"
    },
    {
        name: "Omelette",
        description: "Fluffy eggs filled with cheese and vegetables for a perfect breakfast.",
        ingredients: ["eggs", "cheese", "peppers", "onion", "butter"],
        category: "breakfast",
        tip: "Cook on low heat and don't over-stir for the fluffiest omelette!"
    },
    {
        name: "Scrambled Eggs",
        description: "Creamy scrambled eggs with herbs and cheese.",
        ingredients: ["eggs", "butter", "cheese", "herbs", "cream"],
        category: "breakfast",
        tip: "Remove from heat just before they're done - they'll finish cooking off the heat!"
    },
    {
        name: "Roasted Vegetables",
        description: "Colorful medley of vegetables roasted to perfection with herbs.",
        ingredients: ["carrots", "peppers", "zucchini", "olive oil", "herbs"],
        category: "side",
        tip: "Cut vegetables to similar sizes for even cooking!"
    },
    {
        name: "Garlic Bread",
        description: "Crispy bread brushed with garlic butter and herbs.",
        ingredients: ["bread", "garlic", "butter", "herbs", "cheese"],
        category: "side",
        tip: "Toast until golden brown for the perfect crunch!"
    },
    {
        name: "Vegetable Frittata",
        description: "Italian-style egg dish with vegetables and cheese, perfect for any meal.",
        ingredients: ["eggs", "peppers", "onion", "cheese", "zucchini"],
        category: "main",
        tip: "Start on the stovetop and finish in the oven for even cooking!"
    },
    {
        name: "Chicken Salad",
        description: "Creamy salad with tender chicken, vegetables, and herbs.",
        ingredients: ["chicken", "mayonnaise", "celery", "onion", "herbs"],
        category: "salad",
        tip: "Use leftover roasted chicken for the best flavor!"
    },
    {
        name: "Chicken Stew",
        description: "Hearty and comforting stew with tender chicken and root vegetables.",
        ingredients: ["chicken", "carrots", "potatoes", "onion", "broth"],
        category: "main",
        tip: "Cook low and slow for the most tender chicken!"
    },
    {
        name: "Fish Tacos",
        description: "Light and fresh tacos with crispy fish and zesty toppings.",
        ingredients: ["fish", "tortilla", "cabbage", "lime", "cilantro"],
        category: "mexican",
        tip: "Pat the fish dry before cooking for the crispiest texture!"
    },
    {
        name: "Quiche",
        description: "Savory pie with eggs, cheese, and vegetables in a flaky crust.",
        ingredients: ["eggs", "cheese", "pastry", "onion", "cream"],
        category: "baked",
        tip: "Bake until the center is just set - it will continue cooking as it cools!"
    },
    // Indian/Paneer dishes
    {
        name: "Paneer Butter Masala",
        description: "Creamy and rich Indian curry with paneer in a tomato-based sauce.",
        ingredients: ["paneer", "tomatoes", "onion", "cream", "spices"],
        category: "indian",
        tip: "Fry the paneer cubes first for a better texture!"
    },
    {
        name: "Paneer Tikka",
        description: "Marinated paneer cubes grilled to perfection with spices.",
        ingredients: ["paneer", "tomatoes", "onion", "peppers", "yogurt"],
        category: "indian",
        tip: "Marinate the paneer for at least 2 hours for maximum flavor!"
    },
    {
        name: "Paneer Bhurji",
        description: "Scrambled paneer cooked with tomatoes, onions, and aromatic spices.",
        ingredients: ["paneer", "tomatoes", "onion", "peppers", "spices"],
        category: "indian",
        tip: "Crumble the paneer with your hands for the best texture!"
    },
    {
        name: "Matar Paneer",
        description: "Classic North Indian curry with paneer and green peas in a spiced gravy.",
        ingredients: ["paneer", "peas", "tomatoes", "onion", "spices"],
        category: "indian",
        tip: "Use fresh green peas for the best flavor and color!"
    },
    {
        name: "Paneer Curry",
        description: "Simple and delicious paneer curry with tomatoes and onions.",
        ingredients: ["paneer", "tomatoes", "onion", "garlic", "spices"],
        category: "indian",
        tip: "Cook the onions until golden brown for a deeper flavor!"
    },
    {
        name: "Paneer Fried Rice",
        description: "Indian-style fried rice with paneer cubes and vegetables.",
        ingredients: ["paneer", "rice", "onion", "peppers", "soy sauce"],
        category: "indian",
        tip: "Use day-old rice for the best texture!"
    },
    // Milk-based dishes
    {
        name: "Rice Pudding",
        description: "Creamy and comforting dessert made with rice and milk.",
        ingredients: ["rice", "milk", "sugar", "vanilla", "cinnamon"],
        category: "dessert",
        tip: "Stir frequently to prevent the rice from sticking to the bottom!"
    },
    {
        name: "Creamy Rice Porridge",
        description: "Warm and soothing breakfast porridge with rice and milk.",
        ingredients: ["rice", "milk", "honey", "cinnamon", "butter"],
        category: "breakfast",
        tip: "Cook slowly on low heat for the creamiest texture!"
    },
    {
        name: "Milk Rice",
        description: "Simple and delicious rice cooked in milk with aromatic spices.",
        ingredients: ["rice", "milk", "cardamom", "sugar", "ghee"],
        category: "rice",
        tip: "Use full-fat milk for the richest flavor!"
    },
    {
        name: "Coconut Rice",
        description: "Fragrant rice cooked in coconut milk with aromatic spices.",
        ingredients: ["rice", "coconut milk", "curry leaves", "mustard seeds", "oil"],
        category: "rice",
        tip: "Toast the spices before adding to enhance their flavor!"
    },
    {
        name: "Milk Pasta",
        description: "Creamy pasta dish with milk-based white sauce.",
        ingredients: ["pasta", "milk", "butter", "flour", "cheese"],
        category: "pasta",
        tip: "Make a roux first for the smoothest sauce!"
    },
    // Fruit-based dishes
    {
        name: "Banana Bread",
        description: "Moist and delicious sweet bread made with ripe bananas.",
        ingredients: ["banana", "flour", "sugar", "butter", "eggs"],
        category: "dessert",
        tip: "Use overripe bananas for the best flavor and sweetness!"
    },
    {
        name: "Apple Pie",
        description: "Classic dessert with spiced apples in a flaky crust.",
        ingredients: ["apple", "flour", "sugar", "butter", "cinnamon"],
        category: "dessert",
        tip: "Slice apples thin and evenly for the best texture!"
    },
    {
        name: "Banana Smoothie",
        description: "Creamy and refreshing smoothie with banana and milk.",
        ingredients: ["banana", "milk", "sugar", "ice", "vanilla"],
        category: "drink",
        tip: "Use frozen bananas for a thicker, creamier smoothie!"
    },
    {
        name: "Apple Crumble",
        description: "Warm and comforting dessert with spiced apples and crispy topping.",
        ingredients: ["apple", "flour", "sugar", "butter", "cinnamon"],
        category: "dessert",
        tip: "Don't overmix the crumble topping for a better texture!"
    },
    {
        name: "Banana Pancakes",
        description: "Fluffy pancakes with mashed banana mixed into the batter.",
        ingredients: ["banana", "flour", "milk", "eggs", "sugar"],
        category: "breakfast",
        tip: "Mash the banana well for even distribution in the batter!"
    },
    {
        name: "Apple Fritters",
        description: "Crispy fried apple rings coated in a sweet batter.",
        ingredients: ["apple", "flour", "sugar", "milk", "cinnamon"],
        category: "dessert",
        tip: "Slice apples uniformly for even cooking!"
    },
    {
        name: "Fruit Salad",
        description: "Fresh and colorful mix of seasonal fruits.",
        ingredients: ["apple", "banana", "sugar", "lemon", "honey"],
        category: "dessert",
        tip: "Add lemon juice to prevent fruits from browning!"
    },
    {
        name: "Banana Foster",
        description: "Warm bananas in a caramel sauce with vanilla ice cream.",
        ingredients: ["banana", "butter", "sugar", "rum", "vanilla"],
        category: "dessert",
        tip: "Cook bananas just until they start to soften!"
    },
    {
        name: "Apple Cinnamon Muffins",
        description: "Moist muffins with chunks of apple and warm cinnamon.",
        ingredients: ["apple", "flour", "sugar", "eggs", "cinnamon"],
        category: "breakfast",
        tip: "Don't overmix the batter - it should be slightly lumpy!"
    },
    {
        name: "Sugar Cookies",
        description: "Classic buttery cookies with a sweet, crisp texture.",
        ingredients: ["flour", "sugar", "butter", "eggs", "vanilla"],
        category: "dessert",
        tip: "Chill the dough before baking for better shape retention!"
    },
    // Thai Cuisine
    {
        name: "Pad Thai",
        description: "Classic Thai stir-fried noodles with tamarind, fish sauce, and peanuts.",
        ingredients: ["rice noodles", "chicken", "eggs", "bean sprouts", "peanuts", "lime"],
        category: "thai",
        tip: "Soak rice noodles in warm water before cooking for the best texture!"
    },
    {
        name: "Green Curry",
        description: "Spicy Thai curry with coconut milk, green chilies, and vegetables.",
        ingredients: ["coconut milk", "green chilies", "chicken", "eggplant", "basil", "rice"],
        category: "thai",
        tip: "Use fresh Thai basil for authentic flavor!"
    },
    {
        name: "Tom Yum Soup",
        description: "Hot and sour Thai soup with lemongrass, lime, and shrimp.",
        ingredients: ["shrimp", "lemongrass", "lime", "mushrooms", "chili", "coconut milk"],
        category: "thai",
        tip: "Add lime juice at the end to preserve the fresh citrus flavor!"
    },
    // Korean Cuisine
    {
        name: "Kimchi Fried Rice",
        description: "Spicy Korean fried rice with fermented kimchi, eggs, and chicken.",
        ingredients: ["rice", "kimchi", "eggs", "chicken", "sesame oil", "green onions"],
        category: "korean",
        tip: "Use day-old rice for the best texture!"
    },
    {
        name: "Chicken Bulgogi",
        description: "Marinated Korean chicken with soy sauce, garlic, and pear.",
        ingredients: ["chicken", "soy sauce", "garlic", "pear", "onion", "sesame oil"],
        category: "korean",
        tip: "Thinly slice the chicken and marinate overnight for maximum flavor!"
    },
    {
        name: "Bibimbap",
        description: "Korean rice bowl with vegetables, chicken, and gochujang sauce.",
        ingredients: ["rice", "chicken", "carrots", "spinach", "eggs", "gochujang"],
        category: "korean",
        tip: "Arrange vegetables separately for a beautiful presentation!"
    },
    // Mexican Cuisine
    {
        name: "Chicken Enchiladas",
        description: "Rolled tortillas with chicken, cheese, and spicy sauce.",
        ingredients: ["chicken", "tortillas", "cheese", "tomatoes", "onion", "chilies"],
        category: "mexican",
        tip: "Warm tortillas before rolling to prevent cracking!"
    },
    {
        name: "Chiles Rellenos",
        description: "Stuffed poblano peppers with cheese, battered and fried.",
        ingredients: ["poblano peppers", "cheese", "eggs", "flour", "tomatoes", "onion"],
        category: "mexican",
        tip: "Roast and peel the peppers for the best flavor!"
    },
    {
        name: "Mole Poblano",
        description: "Rich Mexican sauce with chocolate, chilies, and spices.",
        ingredients: ["chicken", "chocolate", "chilies", "tomatoes", "onion", "garlic"],
        category: "mexican",
        tip: "Toast the spices before blending for deeper flavor!"
    },
    // Middle Eastern Cuisine
    {
        name: "Hummus",
        description: "Creamy chickpea dip with tahini, lemon, and garlic.",
        ingredients: ["chickpeas", "tahini", "lemon", "garlic", "olive oil", "paprika"],
        category: "middle-eastern",
        tip: "Use canned chickpeas and reserve the liquid for extra creaminess!"
    },
    {
        name: "Falafel",
        description: "Crispy fried chickpea balls with herbs and spices.",
        ingredients: ["chickpeas", "onion", "garlic", "parsley", "cumin", "flour"],
        category: "middle-eastern",
        tip: "Soak dried chickpeas overnight - don't use canned!"
    },
    {
        name: "Shawarma",
        description: "Marinated meat with spices, served in pita bread.",
        ingredients: ["chicken", "yogurt", "garlic", "lemon", "cumin", "pita bread"],
        category: "middle-eastern",
        tip: "Marinate the meat for at least 4 hours for best results!"
    },
    // Japanese Cuisine
    {
        name: "Sushi Rolls",
        description: "Rice and seaweed rolls with fish and vegetables.",
        ingredients: ["rice", "seaweed", "fish", "cucumber", "avocado", "soy sauce"],
        category: "japanese",
        tip: "Keep your hands wet when working with sushi rice!"
    },
    {
        name: "Chicken Ramen",
        description: "Japanese noodle soup with rich broth, chicken, and toppings.",
        ingredients: ["noodles", "chicken", "eggs", "soy sauce", "green onions", "mushrooms"],
        category: "japanese",
        tip: "Soft-boil the eggs and marinate them in soy sauce!"
    },
    {
        name: "Tempura",
        description: "Light and crispy Japanese fried vegetables and shrimp.",
        ingredients: ["shrimp", "vegetables", "flour", "eggs", "ice water", "oil"],
        category: "japanese",
        tip: "Keep the batter ice-cold for the crispiest tempura!"
    },
    // Chinese Cuisine
    {
        name: "Kung Pao Chicken",
        description: "Spicy Sichuan dish with chicken, peanuts, and vegetables.",
        ingredients: ["chicken", "peanuts", "chilies", "soy sauce", "ginger", "garlic"],
        category: "chinese",
        tip: "Toast the peanuts for extra crunch and flavor!"
    },
    {
        name: "Mapo Tofu",
        description: "Spicy Sichuan tofu with ground chicken and fermented beans.",
        ingredients: ["tofu", "chicken", "fermented beans", "chilies", "ginger", "rice"],
        category: "chinese",
        tip: "Use soft tofu and handle gently to prevent breaking!"
    },
    {
        name: "Crispy Chicken",
        description: "Crispy chicken with pancakes, hoisin sauce, and vegetables.",
        ingredients: ["chicken", "pancakes", "hoisin sauce", "cucumber", "green onions", "sugar"],
        category: "chinese",
        tip: "Marinate the chicken overnight for the best flavor!"
    },
    // French Cuisine
    {
        name: "Coq au Vin",
        description: "French chicken braised in wine with mushrooms and vegetables.",
        ingredients: ["chicken", "wine", "mushrooms", "carrots", "onion", "garlic"],
        category: "french",
        tip: "Use a good quality wine - you'll taste it in the final dish!"
    },
    {
        name: "Ratatouille",
        description: "Provençal stewed vegetable dish with tomatoes and herbs.",
        ingredients: ["tomatoes", "eggplant", "zucchini", "peppers", "onion", "herbs"],
        category: "french",
        tip: "Cook each vegetable separately before combining for best texture!"
    },
    {
        name: "Bouillabaisse",
        description: "Provençal fish stew with saffron and various seafood.",
        ingredients: ["fish", "mussels", "shrimp", "saffron", "tomatoes", "fennel"],
        category: "french",
        tip: "Use a variety of fish for the most complex flavor!"
    },
    // Mediterranean Cuisine
    {
        name: "Moussaka",
        description: "Greek layered casserole with eggplant, chicken, and béchamel.",
        ingredients: ["eggplant", "chicken", "tomatoes", "onion", "cheese", "flour"],
        category: "mediterranean",
        tip: "Salt the eggplant before cooking to remove bitterness!"
    },
    {
        name: "Paella",
        description: "Spanish rice dish with saffron, seafood, and vegetables.",
        ingredients: ["rice", "shrimp", "mussels", "chicken", "saffron", "peppers"],
        category: "spanish",
        tip: "Don't stir the rice after adding liquid - let it form a crust!"
    },
    // Vietnamese Cuisine
    {
        name: "Chicken Pho",
        description: "Vietnamese noodle soup with chicken, herbs, and spices.",
        ingredients: ["chicken", "rice noodles", "onion", "ginger", "cinnamon", "star anise"],
        category: "vietnamese",
        tip: "Simmer the broth for at least 3 hours for the richest flavor!"
    },
    {
        name: "Banh Mi",
        description: "Vietnamese sandwich with pickled vegetables and chicken.",
        ingredients: ["bread", "chicken", "carrots", "cucumber", "cilantro", "mayonnaise"],
        category: "vietnamese",
        tip: "Pickle the vegetables at least 30 minutes before serving!"
    },
    // Indian Cuisine (comprehensive variety)
    {
        name: "Dal Tadka",
        description: "Classic Indian lentil dish with tempering of spices.",
        ingredients: ["toor dal", "onion", "tomatoes", "garlic", "cumin", "turmeric"],
        category: "indian",
        tip: "Don't skip the tempering (tadka) - it's the soul of the dish!"
    },
    {
        name: "Dal Fry",
        description: "Crispy fried dal with onions, tomatoes, and aromatic spices.",
        ingredients: ["toor dal", "onion", "tomatoes", "garlic", "ginger", "spices"],
        category: "indian",
        tip: "Fry the dal until golden brown for the best flavor!"
    },
    {
        name: "Chana Dal",
        description: "Split chickpea dal cooked with spices and herbs.",
        ingredients: ["chana dal", "onion", "tomatoes", "ginger", "garlic", "spices"],
        category: "indian",
        tip: "Soak the dal for at least 2 hours before cooking!"
    },
    {
        name: "Masoor Dal",
        description: "Red lentil dal with simple spices - a comfort food staple.",
        ingredients: ["masoor dal", "onion", "tomatoes", "turmeric", "cumin", "garlic"],
        category: "indian",
        tip: "Cook until the dal is completely soft and mushy!"
    },
    {
        name: "Dal Makhani",
        description: "Creamy Indian lentil curry with butter and cream.",
        ingredients: ["black lentils", "kidney beans", "butter", "cream", "tomatoes", "spices"],
        category: "indian",
        tip: "Simmer the dal for at least an hour for the creamiest texture!"
    },
    {
        name: "Biryani",
        description: "Fragrant Indian rice dish with spices and meat.",
        ingredients: ["rice", "chicken", "yogurt", "saffron", "onion", "spices"],
        category: "indian",
        tip: "Layer the rice and meat for authentic biryani texture!"
    },
    {
        name: "Samosa",
        description: "Crispy Indian pastry filled with spiced potatoes.",
        ingredients: ["potatoes", "flour", "peas", "spices", "onion", "oil"],
        category: "indian",
        tip: "Keep the dough soft and pliable for easy folding!"
    },
    {
        name: "Aloo Gobi",
        description: "Classic Indian dish with potatoes and cauliflower.",
        ingredients: ["potatoes", "cauliflower", "onion", "tomatoes", "turmeric", "cumin"],
        category: "indian",
        tip: "Don't overcook the cauliflower - it should have a slight crunch!"
    },
    {
        name: "Chole",
        description: "Spicy chickpea curry with onions, tomatoes, and Indian spices.",
        ingredients: ["chickpeas", "onion", "tomatoes", "ginger", "garlic", "spices"],
        category: "indian",
        tip: "Soak chickpeas overnight and pressure cook for the best texture!"
    },
    {
        name: "Rajma",
        description: "Kidney bean curry from North India, served with rice.",
        ingredients: ["kidney beans", "onion", "tomatoes", "ginger", "garlic", "spices"],
        category: "indian",
        tip: "The longer you simmer, the better the flavor develops!"
    },
    {
        name: "Malai Kofta",
        description: "Creamy curry with soft vegetable balls in rich tomato-based gravy.",
        ingredients: ["potatoes", "paneer", "cashews", "cream", "tomatoes", "spices"],
        category: "indian",
        tip: "Make sure the kofta balls are well-binded to prevent breaking!"
    },
    {
        name: "Chicken Curry",
        description: "Classic Indian chicken curry with onions, tomatoes, and spices.",
        ingredients: ["chicken", "onion", "tomatoes", "ginger", "garlic", "spices"],
        category: "indian",
        tip: "Marinate the chicken for at least 30 minutes for tender meat!"
    },
    {
        name: "Butter Chicken",
        description: "Creamy tomato-based curry with tender chicken pieces.",
        ingredients: ["chicken", "tomatoes", "butter", "cream", "cashews", "spices"],
        category: "indian",
        tip: "Cook the chicken separately first, then add to the gravy!"
    },
    {
        name: "Tandoori Chicken",
        description: "Marinated chicken cooked in tandoor with yogurt and spices.",
        ingredients: ["chicken", "yogurt", "ginger", "garlic", "spices", "lemon"],
        category: "indian",
        tip: "Marinate overnight and cook at high heat for the authentic char!"
    },
    {
        name: "Raita",
        description: "Cooling yogurt side dish with vegetables and spices.",
        ingredients: ["yogurt", "cucumber", "onion", "cumin", "mint", "salt"],
        category: "indian",
        tip: "Use thick, fresh yogurt and let it chill before serving!"
    },
    {
        name: "Naan",
        description: "Soft Indian flatbread baked in tandoor.",
        ingredients: ["flour", "yogurt", "yeast", "butter", "salt", "sugar"],
        category: "indian",
        tip: "Let the dough rise properly for soft, fluffy naan!"
    },
    {
        name: "Roti",
        description: "Whole wheat Indian flatbread cooked on tawa.",
        ingredients: ["whole wheat flour", "water", "oil", "salt"],
        category: "indian",
        tip: "Knead the dough well and rest it for soft rotis!"
    },
    {
        name: "Idli",
        description: "Soft steamed rice cakes from South India.",
        ingredients: ["rice", "urad dal", "salt", "water", "mustard seeds", "curry leaves"],
        category: "indian",
        tip: "Ferment the batter overnight for fluffy idlis!"
    },
    {
        name: "Dosa",
        description: "Crispy South Indian crepe made from fermented rice and lentil batter.",
        ingredients: ["rice", "urad dal", "salt", "water", "oil", "mustard seeds"],
        category: "indian",
        tip: "The batter should be thin and well-fermented for crispy dosas!"
    },
    {
        name: "Sambar",
        description: "Spicy lentil and vegetable stew from South India.",
        ingredients: ["toor dal", "vegetables", "tamarind", "sambar powder", "onion", "tomatoes"],
        category: "indian",
        tip: "Add vegetables at different stages - hard ones first, soft ones last!"
    },
    {
        name: "Rasam",
        description: "Tangy South Indian soup with tamarind and spices.",
        ingredients: ["tamarind", "tomatoes", "pepper", "cumin", "garlic", "curry leaves"],
        category: "indian",
        tip: "Don't boil the rasam - just bring it to a gentle simmer!"
    },
    {
        name: "Upma",
        description: "Savory semolina porridge with vegetables and spices.",
        ingredients: ["semolina", "onion", "vegetables", "mustard seeds", "curry leaves", "oil"],
        category: "indian",
        tip: "Roast the semolina until golden for the best flavor!"
    },
    {
        name: "Poha",
        description: "Flattened rice dish with onions, peanuts, and spices.",
        ingredients: ["poha", "onion", "peanuts", "potatoes", "turmeric", "mustard seeds"],
        category: "indian",
        tip: "Rinse poha gently and let it soak just enough to soften!"
    },
    {
        name: "Dhokla",
        description: "Steamed savory cake from Gujarat made with gram flour.",
        ingredients: ["gram flour", "yogurt", "ginger", "green chilies", "mustard seeds", "curry leaves"],
        category: "indian",
        tip: "Use eno fruit salt for fluffy, spongy dhoklas!"
    },
    {
        name: "Kadhi",
        description: "Yogurt-based curry with gram flour and spices.",
        ingredients: ["yogurt", "gram flour", "onion", "ginger", "garlic", "spices"],
        category: "indian",
        tip: "Whisk yogurt and gram flour well to avoid lumps!"
    },
    {
        name: "Besan Ladoo",
        description: "Sweet Indian dessert balls made with gram flour, ghee, and milk.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "cardamom", "nuts"],
        category: "indian",
        tip: "Roast the besan on low heat until golden and aromatic for the best flavor!"
    },
    {
        name: "Besan Halwa",
        description: "Rich and creamy Indian dessert made with gram flour and milk.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "saffron", "cardamom"],
        category: "indian",
        tip: "Stir continuously while cooking to avoid lumps and achieve smooth texture!"
    },
    {
        name: "Besan Burfi",
        description: "Fudge-like Indian sweet made with gram flour, milk, and sugar.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "cardamom"],
        category: "indian",
        tip: "Cook until the mixture leaves the sides of the pan for perfect consistency!"
    },
    {
        name: "Besan Chilla",
        description: "Savory Indian pancakes made with gram flour batter and milk.",
        ingredients: ["gram flour", "milk", "onion", "green chilies", "spices", "oil"],
        category: "indian",
        tip: "Make a thin, smooth batter for crispy and evenly cooked chillas!"
    },
    {
        name: "Rajma Chawal",
        description: "Kidney bean curry served with steamed rice - a North Indian favorite.",
        ingredients: ["kidney beans", "rice", "onion", "tomatoes", "ginger", "spices"],
        category: "indian",
        tip: "Serve hot with a squeeze of lemon and onion rings!"
    },
    {
        name: "Chole Bhature",
        description: "Spicy chickpea curry with deep-fried puffy bread.",
        ingredients: ["chickpeas", "flour", "yogurt", "onion", "tomatoes", "spices"],
        category: "indian",
        tip: "Make sure the oil is hot enough for bhature to puff up!"
    },
    {
        name: "Pav Bhaji",
        description: "Spicy vegetable curry served with buttered bread rolls.",
        ingredients: ["vegetables", "butter", "pav", "onion", "tomatoes", "spices"],
        category: "indian",
        tip: "Mash the vegetables well for the authentic bhaji texture!"
    },
    {
        name: "Vada Pav",
        description: "Mumbai street food - spicy potato fritter in a bun.",
        ingredients: ["potatoes", "flour", "bread", "chilies", "garlic", "spices"],
        category: "indian",
        tip: "Make sure the vada is crispy on the outside and soft inside!"
    },
    // Ethiopian Cuisine
    {
        name: "Doro Wat",
        description: "Spicy Ethiopian chicken stew with berbere spice.",
        ingredients: ["chicken", "onion", "berbere", "eggs", "butter", "ginger"],
        category: "ethiopian",
        tip: "Slow-cook the onions until caramelized for the base!"
    },
    // Caribbean Cuisine
    {
        name: "Jerk Chicken",
        description: "Spicy Jamaican chicken with allspice and scotch bonnet peppers.",
        ingredients: ["chicken", "allspice", "scotch bonnet", "thyme", "garlic", "lime"],
        category: "caribbean",
        tip: "Marinate overnight and grill slowly for authentic jerk flavor!"
    },
    // African Cuisine
    {
        name: "Jollof Rice",
        description: "West African rice dish with tomatoes and spices.",
        ingredients: ["rice", "tomatoes", "onion", "peppers", "chicken", "spices"],
        category: "african",
        tip: "Cook the rice in the tomato base for maximum flavor absorption!"
    }
];

// Chef's tips pool
const chefTips = [
    "Always taste as you cook to adjust seasoning perfectly!",
    "Fresh herbs added at the end will brighten any dish!",
    "Don't overcrowd the pan - it lowers the temperature!",
    "Let meat rest after cooking for juicier results!",
    "Salt your pasta water - it should taste like the sea!",
    "Use a sharp knife - it's safer and gives cleaner cuts!",
    "Mise en place (prep everything) before you start cooking!",
    "Heat your pan before adding oil for better searing!",
    "Save vegetable scraps to make homemade stock!",
    "A squeeze of lemon can brighten almost any dish!"
];

// Fun chef quotes for when no recipes are found
const chefQuotes = [
    "Cooking is like painting or writing a song. Just as there are so many notes or colors, there are only so many flavors - but you can combine them in countless ways!",
    "The only real stumbling block is fear of failure. In cooking you've got to have a what-the-hell attitude. - Julia Child",
    "A recipe has no soul. You, as the cook, must bring soul to the recipe. - Thomas Keller",
    "Cooking is an adventure, and sometimes the best dishes come from unexpected ingredient combinations!",
    "The discovery of a new dish does more for human happiness than the discovery of a new star. - Jean Anthelme Brillat-Savarin",
    "Cooking is all about confidence. Don't be afraid to experiment with what you have!",
    "Good food is the foundation of genuine happiness. - Auguste Escoffier",
    "Anyone can cook, but only the fearless can be great. - Ratatouille",
    "The best ingredient is creativity. Try something new with what you have!",
    "Cooking is like love. It should be entered into with abandon or not at all. - Harriet Van Horne",
    "You don't have to cook fancy or complicated masterpieces - just good food from fresh ingredients. - Julia Child",
    "Life is a combination of magic and pasta. - Federico Fellini",
    "Sometimes the best recipes come from using what's available and letting your creativity shine!"
];

// Function to normalize ingredients for matching
function normalizeIngredient(ingredient) {
    return ingredient.toLowerCase().trim();
}

// Function to check if two ingredients match (handles plurals and variations)
function ingredientsMatch(userIng, recipeIng) {
    const normalizedUser = normalizeIngredient(userIng);
    const normalizedRecipe = normalizeIngredient(recipeIng);
    
    // Exact match (highest priority)
    if (normalizedUser === normalizedRecipe) return true;
    
    // Check if one contains the other (handles plurals like "tomato" vs "tomatoes")
    // But only if they're not too different in length (to avoid false matches)
    if (normalizedUser.includes(normalizedRecipe) || normalizedRecipe.includes(normalizedUser)) {
        // Make sure it's not too short to avoid false matches
        const minLength = Math.min(normalizedUser.length, normalizedRecipe.length);
        const maxLength = Math.max(normalizedUser.length, normalizedRecipe.length);
        // Only match if the shorter word is at least 3 chars and not too much shorter
        // Increased flexibility: allow longer variations (e.g., "olive oil" contains "oil")
        if (minLength >= 2 && maxLength <= minLength * 3) {
            // Additional check: ensure it's not a false match (e.g., "oil" matching "boil")
            // Check if the shorter word is at the start or end, or is a complete word
            const shorter = minLength === normalizedUser.length ? normalizedUser : normalizedRecipe;
            const longer = maxLength === normalizedUser.length ? normalizedUser : normalizedRecipe;
            
            // Match if shorter word is at start, end, or surrounded by spaces/dashes
            if (longer.startsWith(shorter) || longer.endsWith(shorter) || 
                longer.includes(' ' + shorter + ' ') || longer.includes('-' + shorter + '-') ||
                longer.includes(' ' + shorter) || longer.includes(shorter + ' ')) {
                return true;
            }
        }
    }
    
    // Check for word-by-word matching (e.g., "olive oil" matches "oil")
    const userWords = normalizedUser.split(/[\s-]+/);
    const recipeWords = normalizedRecipe.split(/[\s-]+/);
    
    // If any word from user matches any word from recipe (and they're substantial words)
    for (const userWord of userWords) {
        if (userWord.length >= 3) {
            for (const recipeWord of recipeWords) {
                if (recipeWord.length >= 3) {
                    if (userWord === recipeWord || 
                        userWord.includes(recipeWord) || 
                        recipeWord.includes(userWord)) {
                        return true;
                    }
                }
            }
        }
    }
    
    // Common ingredient variations - including alternative names from different languages/cultures
    const variations = {
        // Basic vegetables
        'tomato': ['tomatoes', 'tomato', 'tamatar'],
        'onion': ['onions', 'onion', 'pyaz'],
        'garlic': ['garlic', 'lehsun', 'garlic cloves'],
        'potato': ['potatoes', 'potato', 'aloo', 'batata'],
        'carrot': ['carrots', 'carrot', 'gajar'],
        'pepper': ['peppers', 'bell pepper', 'bell peppers', 'capsicum', 'shimla mirch'],
        'zucchini': ['zucchini', 'courgette', 'tori'],
        'lettuce': ['lettuce', 'romaine', 'leaf lettuce', 'salad leaves'],
        
        // Dairy
        'cheese': ['cheeses', 'mozzarella', 'cheddar', 'parmesan', 'feta', 'paneer', 'cottage cheese'],
        'paneer': ['paneer', 'cottage cheese', 'indian cottage cheese'],
        'milk': ['milk', 'cream', 'dairy', 'coconut milk', 'whole milk', 'skim milk', 'doodh'],
        'cream': ['cream', 'milk', 'heavy cream', 'whipping cream', 'coconut cream', 'malai'],
        'yogurt': ['yogurt', 'yoghurt', 'curd', 'dahi'],
        
        // Grains & Flours
        'rice': ['rice', 'white rice', 'brown rice', 'chawal', 'bhaat'],
        'gram flour': ['gram flour', 'besan', 'chickpea flour', 'bengal gram flour'],
        'besan': ['besan', 'gram flour', 'chickpea flour', 'bengal gram flour'],
        'flour': ['flour', 'maida', 'all purpose flour', 'wheat flour', 'atta'],
        'pasta': ['pasta', 'noodles', 'spaghetti', 'penne', 'fettuccine'],
        'noodles': ['noodles', 'noodle', 'pasta', 'rice noodles', 'ramen'],
        'bread': ['bread', 'loaf', 'baguette', 'pav', 'roti bread'],
        'roti': ['roti', 'chapati', 'flatbread', 'indian bread'],
        'naan': ['naan', 'indian flatbread', 'tandoori bread'],
        
        // Legumes & Beans
        'chickpeas': ['chickpeas', 'chickpea', 'garbanzo beans', 'chana', 'kabuli chana'],
        'chana': ['chana', 'chickpeas', 'chickpea', 'garbanzo beans'],
        'kidney beans': ['kidney beans', 'rajma', 'red kidney beans'],
        'rajma': ['rajma', 'kidney beans', 'red kidney beans'],
        'lentils': ['lentils', 'dal', 'daal', 'lentil', 'masoor dal', 'toor dal'],
        'dal': ['dal', 'daal', 'lentils', 'lentil'],
        'black gram': ['black gram', 'urad dal', 'urad', 'black lentils'],
        'urad dal': ['urad dal', 'black gram', 'urad', 'black lentils'],
        
        // Spices & Seasonings
        'spices': ['spices', 'masala', 'garam masala', 'spice mix'],
        'garam masala': ['garam masala', 'spice mix', 'indian spice blend'],
        'turmeric': ['turmeric', 'haldi'],
        'cumin': ['cumin', 'jeera'],
        'coriander': ['coriander', 'dhania', 'cilantro'],
        'mustard seeds': ['mustard seeds', 'rai', 'mustard'],
        'curry leaves': ['curry leaves', 'kadi patta', 'sweet neem leaves'],
        'saffron': ['saffron', 'kesar', 'zafran'],
        'cardamom': ['cardamom', 'elaichi'],
        'cinnamon': ['cinnamon', 'dalchini'],
        'cloves': ['cloves', 'laung'],
        'ginger': ['ginger', 'adrak'],
        'green chilies': ['green chilies', 'green chili', 'hari mirch', 'green chilli'],
        'red chili': ['red chili', 'red chilli', 'lal mirch', 'red chili powder'],
        
        // Oils & Fats
        'oil': ['oil', 'olive oil', 'vegetable oil', 'cooking oil', 'tel'],
        'ghee': ['ghee', 'clarified butter', 'desi ghee'],
        'butter': ['butter', 'makhan', 'unsalted butter'],
        
        // Fruits
        'lemon': ['lemon', 'lemons', 'lemon juice', 'nimbu'],
        'banana': ['banana', 'bananas', 'kela'],
        'apple': ['apple', 'apples', 'seb'],
        'coconut': ['coconut', 'nariyal', 'coco'],
        'coconut milk': ['coconut milk', 'coconut cream', 'coco milk'],
        
        // Sweeteners
        'sugar': ['sugar', 'white sugar', 'brown sugar', 'granulated sugar', 'chini', 'shakkar'],
        
        // Proteins
        'chicken': ['chicken', 'chicken breast', 'chicken thighs', 'murgh'],
        'egg': ['eggs', 'egg', 'anda'],
        'fish': ['fish', 'machli', 'seafood'],
        'shrimp': ['shrimp', 'prawns', 'prawn', 'jhinga'],
        'tofu': ['tofu', 'bean curd'],
        
        // Other common ingredients
        'tahini': ['tahini', 'sesame paste'],
        'peanuts': ['peanuts', 'peanut', 'groundnut', 'moongfali'],
        'sesame seeds': ['sesame seeds', 'til', 'sesame'],
        'mussels': ['mussels', 'mussel'],
        'seaweed': ['seaweed', 'nori', 'kelp'],
        'tortillas': ['tortillas', 'tortilla', 'wraps'],
        'pita bread': ['pita bread', 'pita', 'flatbread'],
        'kimchi': ['kimchi', 'fermented cabbage'],
        'gochujang': ['gochujang', 'korean chili paste'],
        'lemongrass': ['lemongrass', 'lemon grass'],
        'vinegar': ['vinegar', 'sirka'],
        'tomato paste': ['tomato paste', 'tomato puree', 'tomato sauce']
    };
    
    // Check variations - only match if both are in the same variation group
    for (const [key, values] of Object.entries(variations)) {
        // Both ingredients are in the same variation group
        if (values.includes(normalizedUser) && values.includes(normalizedRecipe)) {
            return true;
        }
        // User ingredient is the key, recipe ingredient is in the values
        if (normalizedUser === key && values.includes(normalizedRecipe)) {
            return true;
        }
        // Recipe ingredient is the key, user ingredient is in the values
        if (normalizedRecipe === key && values.includes(normalizedUser)) {
            return true;
        }
    }
    
    return false;
}

// Function to find matching recipes with variety
function findMatchingRecipes(userIngredients) {
    // Parse ingredients - handle comma-separated or space-separated
    let ingredientList = [];
    
    if (userIngredients.includes(',')) {
        // Comma-separated: "paneer, tomato, onion"
        ingredientList = userIngredients.split(',')
            .map(ing => ing.trim())
            .filter(ing => ing.length > 0);
    } else {
        // Space-separated: "paneer tomato onion"
        ingredientList = userIngredients.split(/\s+/)
            .map(ing => ing.trim())
            .filter(ing => ing.length > 0);
    }
    
    const normalizedUserIngredients = ingredientList
        .map(ing => normalizeIngredient(ing))
        .filter(ing => ing.length > 0)
        .filter((ing, index, self) => self.indexOf(ing) === index); // Remove duplicates

    if (normalizedUserIngredients.length === 0) {
        return [];
    }

    // Common ingredients that are less specific (used in many recipes)
    const commonIngredients = ['onion', 'garlic', 'salt', 'pepper', 'oil', 'butter', 'flour', 'water'];
    
    // Score recipes based on ingredient matches - USE ALL USER INGREDIENTS
    const scoredRecipes = recipes.map(recipe => {
        const recipeIngredients = recipe.ingredients.map(ing => normalizeIngredient(ing));
        
        // Find which user ingredients match this recipe
        // Check each user ingredient against ALL recipe ingredients (including multi-word ingredients)
        const matches = normalizedUserIngredients.filter(userIng => {
            // Check direct matches first
            if (recipeIngredients.some(recipeIng => ingredientsMatch(userIng, recipeIng))) {
                return true;
            }
            // Also check if user ingredient appears within any recipe ingredient (e.g., "oil" in "olive oil")
            if (recipeIngredients.some(recipeIng => {
                const recipeWords = recipeIng.split(/[\s-]+/);
                return recipeWords.some(word => ingredientsMatch(userIng, word));
            })) {
                return true;
            }
            return false;
        });
        
        // Calculate how many user ingredients are used (not just matched)
        const ingredientsUsed = matches.length;
        
        // Calculate match percentage
        const matchPercentage = matches.length / normalizedUserIngredients.length;
        
        // Check if recipe matches ALL ingredients (perfect match)
        const matchesAll = matches.length === normalizedUserIngredients.length;
        
        // Boost score for matching less common/specific ingredients
        // If user searches for specific ingredients like "paneer", prioritize recipes with those
        const specificMatches = matches.filter(m => 
            !commonIngredients.some(common => 
                ingredientsMatch(m, common) || m.length < 4
            )
        );
        const bonusScore = specificMatches.length * 3; // Boost for specific ingredient matches
        
        // Calculate total score: number of matches + bonus for specific matches + bonus for using more ingredients
        const totalScore = ingredientsUsed + bonusScore + (matchesAll ? 10 : 0);
        
        return {
            ...recipe,
            score: totalScore,
            matchPercentage: matchPercentage,
            matchedIngredients: matches,
            matchesAll: matchesAll,
            specificMatches: specificMatches.length,
            ingredientsUsed: ingredientsUsed
        };
    });

    // Filter recipes with at least one match (using ANY of the user ingredients)
    // Also include recipes that might match through ingredient variations or partial matches
    let matchingRecipes = scoredRecipes
        .filter(recipe => recipe.ingredientsUsed > 0) // Show recipes that use AT LEAST ONE ingredient
        .sort((a, b) => {
            // Priority 1: Recipes that match ALL ingredients come first
            if (a.matchesAll && !b.matchesAll) return -1;
            if (!a.matchesAll && b.matchesAll) return 1;
            
            // Priority 2: Recipes that use MORE user ingredients
            if (b.ingredientsUsed !== a.ingredientsUsed) {
                return b.ingredientsUsed - a.ingredientsUsed;
            }
            
            // Priority 3: Recipes with more specific ingredient matches
            if (b.specificMatches !== a.specificMatches) {
                return b.specificMatches - a.specificMatches;
            }
            
            // Priority 4: Sort by total score (descending)
            if (b.score !== a.score) {
                return b.score - a.score;
            }
            
            // Priority 5: Sort by match percentage (descending)
            return b.matchPercentage - a.matchPercentage;
        });

    // Prioritize recipes matching ALL ingredients, then partial matches
    const maxResults = 5;
    
    // If no matches found, try a more lenient search
    if (matchingRecipes.length === 0) {
        // Try matching with even more flexibility - check if any recipe ingredient contains user ingredient
        const lenientMatches = scoredRecipes.map(recipe => {
            const recipeIngredients = recipe.ingredients.map(ing => normalizeIngredient(ing));
            const recipeText = recipeIngredients.join(' ') + ' ' + 
                             normalizeIngredient(recipe.name) + ' ' + 
                             normalizeIngredient(recipe.description);
            
            const matches = normalizedUserIngredients.filter(userIng => {
                // Check if user ingredient appears anywhere in recipe text
                return recipeIngredients.some(recipeIng => 
                    recipeIng.includes(userIng) || userIng.includes(recipeIng) ||
                    recipeText.includes(userIng)
                );
            });
            
            return {
                ...recipe,
                ingredientsUsed: matches.length,
                matchPercentage: matches.length / normalizedUserIngredients.length,
                matchesAll: matches.length === normalizedUserIngredients.length,
                score: matches.length
            };
        }).filter(r => r.ingredientsUsed > 0);
        
        if (lenientMatches.length > 0) {
            matchingRecipes = lenientMatches.sort((a, b) => b.score - a.score);
        }
    }
    
    // Separate perfect matches (all ingredients) from partial matches
    const perfectMatches = matchingRecipes.filter(r => r.matchesAll);
    const partialMatches = matchingRecipes.filter(r => !r.matchesAll);
    
    // Sort partial matches by score (best matches first)
    partialMatches.sort((a, b) => {
        // More matches = better
        if (b.score !== a.score) {
            return b.score - a.score;
        }
        // Higher match percentage = better
        return b.matchPercentage - a.matchPercentage;
    });
    
    // First, show ALL perfect matches (recipes with all ingredients)
    // Then show partial matches (recipes with some ingredients)
    // Increase max results to show more recipes
    const selectedRecipes = [
        ...perfectMatches.slice(0, maxResults),
        ...partialMatches.slice(0, maxResults - perfectMatches.length)
    ].slice(0, maxResults);

    return selectedRecipes;
}

// Function to get a random chef tip
function getRandomChefTip() {
    return chefTips[Math.floor(Math.random() * chefTips.length)];
}

// Function to get a random chef quote
function getRandomChefQuote() {
    return chefQuotes[Math.floor(Math.random() * chefQuotes.length)];
}

// Function to get translated recipe data

// Function to display recipes
// Material Icons Helpers
const icons = {
    heart: {
        filled: '<span class="material-icons">favorite</span>',
        outline: '<span class="material-icons">favorite_border</span>'
    },
    chef: '<span class="material-icons">restaurant</span>',
    lightbulb: '<span class="material-icons">lightbulb</span>',
    moon: '<span class="material-icons">dark_mode</span>',
    sun: '<span class="material-icons">light_mode</span>',
    search: '<span class="material-icons">search</span>',
    clock: '<span class="material-icons">schedule</span>',
    users: '<span class="material-icons">people</span>',
    flame: '<span class="material-icons">local_fire_department</span>',
    pot: '<span class="material-icons">soup_kitchen</span>',
    star: '<span class="material-icons">star</span>'
};

// Favorites management
function getFavorites() {
    const favorites = localStorage.getItem('favoriteRecipes');
    return favorites ? JSON.parse(favorites) : [];
}

function saveFavorites(favorites) {
    localStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
    updateFavoritesCount();
}

function toggleFavorite(recipeName) {
    const favorites = getFavorites();
    const index = favorites.indexOf(recipeName);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(recipeName);
    }
    
    saveFavorites(favorites);
    return index === -1; // Returns true if added, false if removed
}

function isFavorite(recipeName) {
    return getFavorites().includes(recipeName);
}

function updateFavoritesCount() {
    const count = getFavorites().length;
    const countElement = document.getElementById('favoritesCount');
    if (countElement) {
        countElement.textContent = count;
    }
}

function displayRecipes(recipes) {
    const resultsContainer = document.getElementById('results');
    const recommendationsSection = document.getElementById('recommendations-section');
    
    if (!resultsContainer) {
        console.error('Results container not found');
        return;
    }
    
    // Show recommendations if no search results
    if (recommendationsSection) {
        recommendationsSection.style.display = recipes.length === 0 ? 'block' : 'none';
    }
    
    if (recipes.length === 0) {
        const quote = getRandomChefQuote();
        resultsContainer.innerHTML = `
            <div class="no-results">
                <h2>No recipes found! ${icons.chef} Try different ingredients!</h2>
                <p class="quote">"${quote}"</p>
            </div>
        `;
        return;
    }

    const favorites = getFavorites();
    
    resultsContainer.innerHTML = recipes.map(recipe => {
        const tip = recipe.tip || getRandomChefTip();
        const isFav = favorites.includes(recipe.name);
        return `
            <div class="recipe-card" data-recipe-name="${recipe.name}">
                <div class="recipe-card-header">
                    <h2 class="recipe-name">${recipe.name}</h2>
                    <button class="favorite-btn ${isFav ? 'favorited' : ''}" data-recipe="${recipe.name}" aria-label="Add to favorites">
                        <span class="heart-icon">${isFav ? icons.heart.filled : icons.heart.outline}</span>
                    </button>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                <div class="chef-tip"><span class="chef-tip-label">Chef's Tip:</span>${tip}</div>
                <h3 class="ingredients-title">Ingredients:</h3>
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(ing => 
                        `<li class="ingredient-item">${ing}</li>`
                    ).join('')}
                </ul>
                <a href="recipe.html?name=${encodeURIComponent(recipe.name)}" target="_blank" class="view-recipe-btn">View Recipe</a>
            </div>
        `;
    }).join('');
    
    // Add event listeners to favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const recipeName = btn.getAttribute('data-recipe');
            const wasAdded = toggleFavorite(recipeName);
            const heartIcon = btn.querySelector('.heart-icon');
            
            if (wasAdded) {
                btn.classList.add('favorited');
                heartIcon.innerHTML = icons.heart.filled;
                btn.style.animation = 'heartPulse 0.5s ease';
            } else {
                btn.classList.remove('favorited');
                heartIcon.innerHTML = icons.heart.outline;
            }
            
            // Remove animation class after animation completes
            setTimeout(() => {
                btn.style.animation = '';
            }, 500);
        });
    });
    
    updateFavoritesCount();
}

function displayFavorites() {
    const favorites = getFavorites();
    const resultsContainer = document.getElementById('results');
    const recommendationsSection = document.getElementById('recommendations-section');
    
    // Hide recommendations when viewing favorites
    if (recommendationsSection) {
        recommendationsSection.style.display = 'none';
    }
    
    if (favorites.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <h2>No favorites yet! ${icons.heart.filled}</h2>
                <p class="quote">Start exploring recipes and click the heart to save your favorites!</p>
            </div>
        `;
        return;
    }
    
    // Find favorite recipes from the recipes array
    const favoriteRecipes = recipes.filter(recipe => favorites.includes(recipe.name));
    displayRecipes(favoriteRecipes);
}

// Category mappings for recommendations
const categoryMappings = {
    "Desserts": ["dessert"],
    "Curries": ["indian"],
    "Italian": ["pasta", "pizza"],
    "Spanish": ["spanish", "mediterranean"],
    "Japanese": ["japanese"],
    "Indian": ["indian"],
    "Thai": ["thai"],
    "Korean": ["korean"],
    "Chinese": ["chinese"],
    "French": ["french"],
    "Mediterranean": ["mediterranean"],
    "Mexican": ["mexican"],
    "Middle Eastern": ["middle-eastern"],
    "Vietnamese": ["vietnamese"],
    "Breakfast": ["breakfast"],
    "Soups": ["soup"],
    "Salads": ["salad"],
    "Appetizers": ["appetizer"]
};

function getRecipesByCategory(categoryName) {
    const categories = categoryMappings[categoryName] || [];
    let filteredRecipes = recipes.filter(recipe => categories.includes(recipe.category));
    
    // Special handling for Curries - show only curry dishes
    if (categoryName === "Curries") {
        filteredRecipes = recipes.filter(recipe => {
            const name = recipe.name.toLowerCase();
            const desc = recipe.description.toLowerCase();
            return name.includes('curry') || 
                   name.includes('dal') || 
                   name.includes('chole') || 
                   name.includes('rajma') ||
                   name.includes('kofta') ||
                   desc.includes('curry') ||
                   (recipe.category === "indian" && (
                       name.includes('butter chicken') ||
                       name.includes('chicken curry') ||
                       name.includes('paneer curry') ||
                       name.includes('matar paneer')
                   ));
        });
    }
    
    return filteredRecipes;
}

function displayCategoryRecipes(categoryName) {
    const categoryRecipes = getRecipesByCategory(categoryName);
    const categoryResults = document.getElementById('categoryResults');
    const resultsContainer = document.getElementById('results');
    const recommendationsSection = document.getElementById('recommendations-section');
    
    // Hide main results and show recommendations
    if (resultsContainer) {
        resultsContainer.innerHTML = '';
    }
    
    if (categoryRecipes.length === 0) {
        categoryResults.innerHTML = `
            <div class="no-results">
                <h3>No recipes found in this category</h3>
            </div>
        `;
        return;
    }
    
    // Shuffle and show all recipes (or up to 20 for better performance)
    const shuffled = [...categoryRecipes].sort(() => Math.random() - 0.5);
    const maxDisplay = Math.min(categoryRecipes.length, 20); // Show up to 20 recipes
    const displayRecipes = shuffled.slice(0, maxDisplay);
    
    const favorites = getFavorites();
    
    categoryResults.innerHTML = `
        <div class="category-header">
            <h3 class="category-name">${categoryName} Recipes</h3>
            <p class="category-count">${displayRecipes.length} of ${categoryRecipes.length} recipes shown</p>
        </div>
        <div class="category-recipes-grid">
            ${displayRecipes.map(recipe => {
                const tip = recipe.tip || getRandomChefTip();
                const isFav = favorites.includes(recipe.name);
                return `
                    <div class="recipe-card-small" data-recipe-name="${recipe.name}">
                        <div class="recipe-card-header">
                            <h3 class="recipe-name-small">${recipe.name}</h3>
                            <button class="favorite-btn ${isFav ? 'favorited' : ''}" data-recipe="${recipe.name}" aria-label="Add to favorites">
                                <span class="heart-icon">${isFav ? icons.heart.filled : icons.heart.outline}</span>
                            </button>
                        </div>
                        <p class="recipe-description-small">${recipe.description}</p>
                        <div class="chef-tip-small">
                            <span class="chef-tip-label">${icons.lightbulb}</span>${tip}
                        </div>
                        <div class="recipe-actions-small">
                            <a href="recipe.html?name=${encodeURIComponent(recipe.name)}" target="_blank" class="view-recipe-btn-small">View Recipe →</a>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    // Add event listeners to favorite buttons
    categoryResults.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const recipeName = btn.getAttribute('data-recipe');
            const wasAdded = toggleFavorite(recipeName);
            const heartIcon = btn.querySelector('.heart-icon');
            
            if (wasAdded) {
                btn.classList.add('favorited');
                heartIcon.innerHTML = icons.heart.filled;
                btn.style.animation = 'heartPulse 0.5s ease';
            } else {
                btn.classList.remove('favorited');
                heartIcon.innerHTML = icons.heart.outline;
            }
            
            setTimeout(() => {
                btn.style.animation = '';
            }, 500);
        });
    });
}

function initRecommendations() {
    const categoryTabs = document.getElementById('categoryTabs');
    if (!categoryTabs) return;
    
    const categoryIcons = {
        "Desserts": '<span class="material-icons">cake</span>',
        "Curries": '<span class="material-icons">local_cafe</span>',
        "Italian": '<span class="material-icons">local_pizza</span>',
        "Spanish": '<span class="material-icons">fastfood</span>',
        "Japanese": '<span class="material-icons">ramen_dining</span>',
        "Indian": '<span class="material-icons">dinner_dining</span>',
        "Thai": '<span class="material-icons">lunch_dining</span>',
        "Korean": '<span class="material-icons">rice_bowl</span>',
        "Chinese": '<span class="material-icons">takeout_dining</span>',
        "French": '<span class="material-icons">wine_bar</span>',
        "Mediterranean": '<span class="material-icons">set_meal</span>',
        "Mexican": '<span class="material-icons">local_dining</span>',
        "Middle Eastern": '<span class="material-icons">kebab_dining</span>',
        "Vietnamese": '<span class="material-icons">restaurant_menu</span>',
        "Breakfast": '<span class="material-icons">breakfast_dining</span>',
        "Soups": '<span class="material-icons">soup_kitchen</span>',
        "Salads": '<span class="material-icons">eco</span>',
        "Appetizers": '<span class="material-icons">dining</span>'
    };
    
    categoryTabs.innerHTML = Object.keys(categoryMappings).map((category, index) => {
        const icon = categoryIcons[category] || '<span class="material-icons">restaurant</span>';
        return `
            <button class="category-tab ${index === 0 ? 'active' : ''}" data-category="${category}">
                <span class="category-icon">${icon}</span>
                <span class="category-label">${category}</span>
            </button>
        `;
    }).join('');
    
    // Add click listeners
    categoryTabs.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            categoryTabs.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            // Display recipes for this category
            const category = tab.getAttribute('data-category');
            displayCategoryRecipes(category);
        });
    });
    
    // Display first category by default
    const firstCategory = Object.keys(categoryMappings)[0];
    displayCategoryRecipes(firstCategory);
}


// Dark Mode Functions
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeButton(true);
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            const isDarkMode = document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
            updateDarkModeButton(isDarkMode);
        });
    }
}

function updateDarkModeButton(isDarkMode) {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const icon = darkModeToggle.querySelector('.dark-mode-icon');
    const text = darkModeToggle.querySelector('.dark-mode-text');
    
    if (isDarkMode) {
        icon.innerHTML = icons.sun;
        text.textContent = 'Light Mode';
    } else {
        icon.innerHTML = icons.moon;
        text.textContent = 'Dark Mode';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const findRecipesBtn = document.getElementById('findRecipesBtn');
    const ingredientInput = document.getElementById('ingredientInput');
    const viewFavoritesBtn = document.getElementById('viewFavoritesBtn');

    // Initialize dark mode
    initDarkMode();
    
    // Update favorites count on load
    updateFavoritesCount();

    // View favorites button
    if (viewFavoritesBtn) {
        viewFavoritesBtn.addEventListener('click', () => {
            displayFavorites();
        });
    }

    // Find recipes button click
    if (findRecipesBtn && ingredientInput) {
        findRecipesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const userIngredients = ingredientInput.value.trim();
            
            if (userIngredients.length === 0) {
                // Show a message or return early
                return;
            }
            
            const matchingRecipes = findMatchingRecipes(userIngredients);
            displayRecipes(matchingRecipes);
            
            // Scroll to results
            const resultsContainer = document.getElementById('results');
            if (resultsContainer) {
                resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
    
    // Initialize recommendations
    initRecommendations();

    // Enter key support
    if (ingredientInput && findRecipesBtn) {
        ingredientInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                findRecipesBtn.click();
            }
        });
    }
});

