// Recipe database with full details
const recipeDatabase = {
    "Paneer Butter Masala": {
        name: "Paneer Butter Masala",
        description: "Creamy and rich Indian curry with paneer in a tomato-based sauce.",
        ingredients: ["paneer", "tomatoes", "onion", "cream", "spices"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Fry the paneer cubes first for a better texture!",
        instructions: [
            "Heat oil in a pan and fry paneer cubes until golden brown. Set aside.",
            "In the same pan, sauté onions until translucent.",
            "Add tomatoes and cook until soft and mushy.",
            "Add spices (turmeric, red chili powder, garam masala) and cook for 2 minutes.",
            "Blend the mixture into a smooth paste.",
            "Return to pan, add cream and bring to a gentle simmer.",
            "Add fried paneer cubes and cook for 5 minutes.",
            "Garnish with fresh cilantro and serve hot with naan or rice."
        ]
    },
    "Paneer Tikka": {
        name: "Paneer Tikka",
        description: "Marinated paneer cubes grilled to perfection with spices.",
        ingredients: ["paneer", "tomatoes", "onion", "peppers", "yogurt"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Marinate the paneer for at least 2 hours for maximum flavor!",
        instructions: [
            "Cut paneer, tomatoes, onions, and peppers into cubes.",
            "Mix yogurt with spices, ginger-garlic paste, and lemon juice.",
            "Add paneer and vegetables to the marinade and mix well.",
            "Let it marinate for at least 2 hours in the refrigerator.",
            "Thread the marinated pieces onto skewers.",
            "Grill or bake in oven at 200°C for 15-20 minutes, turning halfway.",
            "Serve hot with mint chutney and lemon wedges."
        ]
    },
    "Lemon Rice": {
        name: "Lemon Rice",
        description: "Tangy and aromatic South Indian rice dish with lemon and spices.",
        ingredients: ["rice", "lemon", "oil", "mustard seeds", "curry leaves"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Add lemon juice at the end to preserve its fresh flavor!",
        instructions: [
            "Cook rice and let it cool completely.",
            "Heat oil in a pan and add mustard seeds. Let them pop.",
            "Add curry leaves, peanuts, and green chilies. Sauté for 2 minutes.",
            "Add turmeric powder and mix well.",
            "Add the cooled rice and mix gently to coat with spices.",
            "Add salt and lemon juice. Mix well.",
            "Garnish with fresh cilantro and serve hot."
        ]
    },
    "Pasta Carbonara": {
        name: "Pasta Carbonara",
        description: "Creamy pasta with eggs, cheese, mushrooms, and black pepper - a vegetarian version.",
        ingredients: ["pasta", "eggs", "cheese", "mushrooms", "black pepper"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Toss the pasta off the heat to prevent the eggs from scrambling!",
        instructions: [
            "Cook pasta in salted boiling water until al dente. Reserve pasta water.",
            "In a pan, sauté mushrooms until golden. Remove and set aside.",
            "In a bowl, whisk eggs and grated cheese together.",
            "Drain pasta and add to the pan with mushrooms (off heat).",
            "Quickly add the egg mixture and toss, adding pasta water as needed.",
            "Add black pepper and more cheese. Toss until creamy.",
            "Serve immediately with extra cheese and pepper."
        ]
    },
    "Chicken Teriyaki": {
        name: "Chicken Teriyaki",
        description: "Sweet and savory Japanese-style chicken glazed with teriyaki sauce.",
        ingredients: ["chicken", "soy sauce", "ginger", "garlic", "rice"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Let the sauce reduce until it's thick and glossy!",
        instructions: [
            "Cut chicken into bite-sized pieces and season with salt and pepper.",
            "Mix soy sauce, sugar, ginger, and garlic for teriyaki sauce.",
            "Heat oil in a pan and cook chicken until golden brown.",
            "Add the teriyaki sauce and bring to a boil.",
            "Reduce heat and simmer until sauce thickens and coats the chicken.",
            "Serve over steamed rice with steamed vegetables."
        ]
    },
    "Fried Rice": {
        name: "Fried Rice",
        description: "Classic Asian dish with rice, vegetables, eggs, and savory seasonings.",
        ingredients: ["rice", "eggs", "carrots", "peas", "soy sauce", "oil"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use day-old cold rice for the best texture!",
        instructions: [
            "Heat oil in a large pan or wok over high heat.",
            "Scramble eggs and set aside.",
            "Add vegetables (carrots, peas) and stir-fry for 2 minutes.",
            "Add cold cooked rice and break up any clumps.",
            "Add soy sauce and mix well.",
            "Return scrambled eggs to the pan and mix.",
            "Season with salt and pepper. Serve hot."
        ]
    },
    "Lemon Herb Rice": {
        name: "Lemon Herb Rice",
        description: "Flavorful rice dish with fresh lemon, herbs, and olive oil.",
        ingredients: ["rice", "lemon", "olive oil", "herbs", "garlic"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Zest the lemon before juicing for extra flavor!",
        instructions: [
            "Cook rice according to package directions and let cool slightly.",
            "Heat olive oil in a pan and sauté garlic until fragrant.",
            "Add lemon zest and fresh herbs (parsley, dill).",
            "Add the cooked rice and mix gently.",
            "Add lemon juice and season with salt and pepper.",
            "Mix well and serve warm."
        ]
    },
    "Salmon with Vegetables": {
        name: "Salmon with Vegetables",
        description: "Healthy and delicious baked salmon with roasted seasonal vegetables.",
        ingredients: ["salmon", "broccoli", "carrots", "lemon", "olive oil"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Don't overcook the salmon - it should be slightly pink in the center!",
        instructions: [
            "Preheat oven to 200°C.",
            "Season salmon fillets with salt, pepper, and lemon juice.",
            "Toss vegetables with olive oil and seasonings.",
            "Place salmon and vegetables on a baking sheet.",
            "Bake for 15-20 minutes until salmon is cooked through.",
            "Serve immediately with lemon wedges."
        ]
    },
    "Caesar Salad": {
        name: "Caesar Salad",
        description: "Classic romaine salad with creamy dressing, croutons, and parmesan.",
        ingredients: ["lettuce", "cheese", "bread", "eggs", "lemon"],
        cookingTime: "15 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Make the dressing fresh for the best flavor!",
        instructions: [
            "Wash and chop romaine lettuce into bite-sized pieces.",
            "Make croutons by toasting bread cubes with olive oil and garlic.",
            "Whisk together eggs, lemon juice, olive oil, and anchovies for dressing.",
            "Add grated parmesan to the dressing and mix well.",
            "Toss lettuce with dressing until well coated.",
            "Top with croutons and extra parmesan. Serve immediately."
        ]
    },
    "Paneer Bhurji": {
        name: "Paneer Bhurji",
        description: "Scrambled paneer cooked with tomatoes, onions, and aromatic spices.",
        ingredients: ["paneer", "tomatoes", "onion", "peppers", "spices"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Crumble the paneer with your hands for the best texture!",
        instructions: [
            "Crumble paneer with your hands or grate it.",
            "Heat oil in a pan and sauté onions until golden.",
            "Add tomatoes and cook until soft.",
            "Add spices (turmeric, red chili, garam masala) and cook for 2 minutes.",
            "Add crumbled paneer and mix well.",
            "Add peppers and cook for 3-4 minutes.",
            "Garnish with fresh cilantro and serve hot with roti or bread."
        ]
    },
    "Paneer Curry": {
        name: "Paneer Curry",
        description: "Simple and delicious paneer curry with tomatoes and onions.",
        ingredients: ["paneer", "tomatoes", "onion", "garlic", "spices"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Cook the onions until golden brown for a deeper flavor!",
        instructions: [
            "Cut paneer into cubes and lightly fry them. Set aside.",
            "Heat oil and sauté onions until golden brown.",
            "Add garlic and cook for 1 minute.",
            "Add tomatoes and cook until mushy.",
            "Add spices and cook for 2-3 minutes.",
            "Add water and bring to a boil.",
            "Add paneer cubes and simmer for 5 minutes.",
            "Garnish with cilantro and serve hot."
        ]
    },
    "Matar Paneer": {
        name: "Matar Paneer",
        description: "Classic North Indian curry with paneer and green peas in a spiced gravy.",
        ingredients: ["paneer", "peas", "tomatoes", "onion", "spices"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Use fresh green peas for the best flavor and color!",
        instructions: [
            "Fry paneer cubes until golden and set aside.",
            "Heat oil and sauté onions until translucent.",
            "Add tomatoes and cook until soft.",
            "Add spices and cook for 2 minutes.",
            "Blend the mixture into a smooth paste.",
            "Return to pan, add peas and cook for 5 minutes.",
            "Add paneer cubes and simmer for 5 minutes.",
            "Garnish with fresh cilantro and serve hot."
        ]
    },
    "Paneer Fried Rice": {
        name: "Paneer Fried Rice",
        description: "Indian-style fried rice with paneer cubes and vegetables.",
        ingredients: ["paneer", "rice", "onion", "peppers", "soy sauce"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use day-old rice for the best texture!",
        instructions: [
            "Cook rice and let it cool completely.",
            "Cut paneer into cubes and lightly fry them.",
            "Heat oil in a pan and sauté onions and peppers.",
            "Add soy sauce and mix well.",
            "Add cooled rice and mix gently.",
            "Add fried paneer cubes and mix.",
            "Season with salt and pepper. Serve hot."
        ]
    },
    "Creamy Tomato Pasta": {
        name: "Creamy Tomato Pasta",
        description: "Rich and comforting pasta dish with a velvety tomato sauce.",
        ingredients: ["tomatoes", "pasta", "cream", "garlic", "onion"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Save some pasta water to add to your sauce for creaminess!",
        instructions: [
            "Cook pasta in salted boiling water until al dente. Reserve 1 cup pasta water.",
            "Heat olive oil and sauté garlic and onions until soft.",
            "Add tomatoes and cook until they break down.",
            "Add cream and bring to a gentle simmer.",
            "Add reserved pasta water as needed for consistency.",
            "Toss cooked pasta with the sauce.",
            "Garnish with fresh basil and serve immediately."
        ]
    },
    "Classic Margherita Pizza": {
        name: "Classic Margherita Pizza",
        description: "A timeless Italian favorite with fresh tomatoes, mozzarella, and basil.",
        ingredients: ["tomatoes", "cheese", "flour", "olive oil", "basil"],
        cookingTime: "45 minutes",
        servings: "2-3",
        difficulty: "Medium",
        tip: "Let the dough rest at room temperature for better flavor!",
        instructions: [
            "Mix flour, yeast, salt, and water to make pizza dough.",
            "Knead until smooth and let rise for 1 hour.",
            "Preheat oven to the highest temperature (250°C).",
            "Roll out the dough into a pizza base.",
            "Spread tomato sauce and top with cheese.",
            "Drizzle with olive oil and bake for 10-12 minutes.",
            "Garnish with fresh basil leaves and serve hot."
        ]
    },
    "Greek Salad": {
        name: "Greek Salad",
        description: "Crisp and refreshing Mediterranean salad with fresh vegetables and feta.",
        ingredients: ["tomatoes", "cucumber", "olives", "feta cheese", "olive oil"],
        cookingTime: "15 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Chill the vegetables before serving for extra crispness!",
        instructions: [
            "Wash and cut tomatoes into wedges.",
            "Slice cucumber into rounds.",
            "Cut red onion into thin slices.",
            "Place vegetables in a large bowl.",
            "Add olives and feta cheese cubes.",
            "Drizzle with olive oil and lemon juice.",
            "Season with salt, pepper, and oregano. Toss gently and serve."
        ]
    },
    "Caprese Salad": {
        name: "Caprese Salad",
        description: "Fresh and light Italian salad combining tomatoes, mozzarella, and basil.",
        ingredients: ["tomatoes", "cheese", "basil", "olive oil", "balsamic"],
        cookingTime: "10 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use room temperature ingredients for the best flavor!",
        instructions: [
            "Slice tomatoes and mozzarella cheese into rounds.",
            "Arrange them alternately on a platter.",
            "Place fresh basil leaves between slices.",
            "Drizzle with olive oil and balsamic vinegar.",
            "Season with salt and black pepper.",
            "Let it sit for 10 minutes before serving."
        ]
    },
    "Paneer Bhurji": {
        name: "Paneer Bhurji",
        description: "Scrambled paneer cooked with tomatoes, onions, and aromatic spices.",
        ingredients: ["paneer", "tomatoes", "onion", "peppers", "spices"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Crumble the paneer with your hands for the best texture!",
        instructions: [
            "Crumble paneer with your hands or grate it.",
            "Heat oil in a pan and sauté onions until golden.",
            "Add tomatoes and cook until soft.",
            "Add spices (turmeric, red chili, garam masala) and cook for 2 minutes.",
            "Add crumbled paneer and mix well.",
            "Add peppers and cook for 3-4 minutes.",
            "Garnish with fresh cilantro and serve hot with roti or bread."
        ]
    },
    "Paneer Curry": {
        name: "Paneer Curry",
        description: "Simple and delicious paneer curry with tomatoes and onions.",
        ingredients: ["paneer", "tomatoes", "onion", "garlic", "spices"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Cook the onions until golden brown for a deeper flavor!",
        instructions: [
            "Cut paneer into cubes and lightly fry them. Set aside.",
            "Heat oil and sauté onions until golden brown.",
            "Add garlic and cook for 1 minute.",
            "Add tomatoes and cook until mushy.",
            "Add spices and cook for 2-3 minutes.",
            "Add water and bring to a boil.",
            "Add paneer cubes and simmer for 5 minutes.",
            "Garnish with cilantro and serve hot."
        ]
    },
    "Matar Paneer": {
        name: "Matar Paneer",
        description: "Classic North Indian curry with paneer and green peas in a spiced gravy.",
        ingredients: ["paneer", "peas", "tomatoes", "onion", "spices"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Use fresh green peas for the best flavor and color!",
        instructions: [
            "Fry paneer cubes until golden and set aside.",
            "Heat oil and sauté onions until translucent.",
            "Add tomatoes and cook until soft.",
            "Add spices and cook for 2 minutes.",
            "Blend the mixture into a smooth paste.",
            "Return to pan, add peas and cook for 5 minutes.",
            "Add paneer cubes and simmer for 5 minutes.",
            "Garnish with fresh cilantro and serve hot."
        ]
    },
    "Paneer Fried Rice": {
        name: "Paneer Fried Rice",
        description: "Indian-style fried rice with paneer cubes and vegetables.",
        ingredients: ["paneer", "rice", "onion", "peppers", "soy sauce"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use day-old rice for the best texture!",
        instructions: [
            "Cook rice and let it cool completely.",
            "Cut paneer into cubes and lightly fry them.",
            "Heat oil in a pan and sauté onions and peppers.",
            "Add soy sauce and mix well.",
            "Add cooled rice and mix gently.",
            "Add fried paneer cubes and mix.",
            "Season with salt and pepper. Serve hot."
        ]
    },
    "Lemon Herb Rice": {
        name: "Lemon Herb Rice",
        description: "Flavorful rice dish with fresh lemon, herbs, and olive oil.",
        ingredients: ["rice", "lemon", "olive oil", "herbs", "garlic"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Zest the lemon before juicing for extra flavor!",
        instructions: [
            "Cook rice according to package directions and let cool slightly.",
            "Heat olive oil in a pan and sauté garlic until fragrant.",
            "Add lemon zest and fresh herbs (parsley, dill).",
            "Add the cooked rice and mix gently.",
            "Add lemon juice and season with salt and pepper.",
            "Mix well and serve warm."
        ]
    },
    "Rice Pudding": {
        name: "Rice Pudding",
        description: "Creamy and comforting dessert made with rice and milk.",
        ingredients: ["rice", "milk", "sugar", "vanilla", "cinnamon"],
        cookingTime: "40 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Stir frequently to prevent the rice from sticking to the bottom!",
        instructions: [
            "Rinse rice and place in a saucepan with milk.",
            "Bring to a boil, then reduce heat to low.",
            "Simmer for 30-35 minutes, stirring frequently.",
            "Add sugar and vanilla extract, stir until dissolved.",
            "Continue cooking until rice is tender and mixture is creamy.",
            "Remove from heat and let cool slightly.",
            "Serve warm or chilled, sprinkled with cinnamon."
        ]
    },
    "Creamy Rice Porridge": {
        name: "Creamy Rice Porridge",
        description: "Warm and soothing breakfast porridge with rice and milk.",
        ingredients: ["rice", "milk", "honey", "cinnamon", "butter"],
        cookingTime: "35 minutes",
        servings: "2",
        difficulty: "Easy",
        tip: "Cook slowly on low heat for the creamiest texture!",
        instructions: [
            "Combine rice and milk in a saucepan.",
            "Bring to a gentle boil, then reduce to low heat.",
            "Simmer for 25-30 minutes, stirring occasionally.",
            "Add butter and continue cooking until creamy.",
            "Stir in honey and cinnamon to taste.",
            "Serve warm in bowls."
        ]
    },
    "Milk Rice": {
        name: "Milk Rice",
        description: "Simple and delicious rice cooked in milk with aromatic spices.",
        ingredients: ["rice", "milk", "cardamom", "sugar", "ghee"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use full-fat milk for the richest flavor!",
        instructions: [
            "Wash rice and soak for 30 minutes.",
            "Heat ghee in a pot and add cardamom pods.",
            "Add rice and milk, bring to a boil.",
            "Reduce heat and simmer until rice is cooked.",
            "Add sugar and stir gently.",
            "Cook until milk is absorbed and rice is creamy.",
            "Serve warm."
        ]
    },
    "Coconut Rice": {
        name: "Coconut Rice",
        description: "Fragrant rice cooked in coconut milk with aromatic spices.",
        ingredients: ["rice", "coconut milk", "curry leaves", "mustard seeds", "oil"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Toast the spices before adding to enhance their flavor!",
        instructions: [
            "Wash rice and drain well.",
            "Heat oil in a pot and add mustard seeds.",
            "When seeds pop, add curry leaves.",
            "Add rice and coconut milk.",
            "Bring to a boil, then reduce heat.",
            "Cover and simmer until rice is cooked.",
            "Fluff with a fork and serve."
        ]
    },
    "Milk Pasta": {
        name: "Milk Pasta",
        description: "Creamy pasta dish with milk-based white sauce.",
        ingredients: ["pasta", "milk", "butter", "flour", "cheese"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Make a roux first for the smoothest sauce!",
        instructions: [
            "Cook pasta according to package directions. Drain and set aside.",
            "Melt butter in a saucepan over medium heat.",
            "Add flour and whisk for 1-2 minutes to make a roux.",
            "Gradually add milk, whisking constantly to prevent lumps.",
            "Cook until sauce thickens and is smooth.",
            "Add grated cheese and stir until melted.",
            "Toss pasta with the sauce and serve hot."
        ]
    },
    "Banana Bread": {
        name: "Banana Bread",
        description: "Moist and delicious sweet bread made with ripe bananas.",
        ingredients: ["banana", "flour", "sugar", "butter", "eggs"],
        cookingTime: "60 minutes",
        servings: "8",
        difficulty: "Easy",
        tip: "Use overripe bananas for the best flavor and sweetness!",
        instructions: [
            "Preheat oven to 175°C and grease a loaf pan.",
            "Mash bananas in a bowl until smooth.",
            "Cream butter and sugar together until fluffy.",
            "Beat in eggs one at a time, then add mashed bananas.",
            "Gradually mix in flour until just combined.",
            "Pour batter into prepared pan.",
            "Bake for 50-60 minutes until golden and a toothpick comes out clean.",
            "Cool before slicing and serving."
        ]
    },
    "Apple Pie": {
        name: "Apple Pie",
        description: "Classic dessert with spiced apples in a flaky crust.",
        ingredients: ["apple", "flour", "sugar", "butter", "cinnamon"],
        cookingTime: "75 minutes",
        servings: "8",
        difficulty: "Medium",
        tip: "Slice apples thin and evenly for the best texture!",
        instructions: [
            "Prepare pie crust and line a pie dish.",
            "Peel and slice apples into thin slices.",
            "Mix apples with sugar and cinnamon.",
            "Fill the pie crust with apple mixture.",
            "Cover with top crust and seal edges.",
            "Cut vents in the top crust.",
            "Bake at 200°C for 45-50 minutes until golden.",
            "Cool before serving."
        ]
    },
    "Banana Smoothie": {
        name: "Banana Smoothie",
        description: "Creamy and refreshing smoothie with banana and milk.",
        ingredients: ["banana", "milk", "sugar", "ice", "vanilla"],
        cookingTime: "5 minutes",
        servings: "2",
        difficulty: "Easy",
        tip: "Use frozen bananas for a thicker, creamier smoothie!",
        instructions: [
            "Peel and slice banana into chunks.",
            "Add banana, milk, sugar, and vanilla to a blender.",
            "Add ice cubes.",
            "Blend until smooth and creamy.",
            "Pour into glasses and serve immediately."
        ]
    },
    "Apple Crumble": {
        name: "Apple Crumble",
        description: "Warm and comforting dessert with spiced apples and crispy topping.",
        ingredients: ["apple", "flour", "sugar", "butter", "cinnamon"],
        cookingTime: "45 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Don't overmix the crumble topping for a better texture!",
        instructions: [
            "Preheat oven to 180°C.",
            "Peel and slice apples, arrange in a baking dish.",
            "Sprinkle with cinnamon and some sugar.",
            "Mix flour, remaining sugar, and butter until crumbly.",
            "Sprinkle crumble topping over apples.",
            "Bake for 35-40 minutes until golden and bubbly.",
            "Serve warm with ice cream or cream."
        ]
    },
    "Banana Pancakes": {
        name: "Banana Pancakes",
        description: "Fluffy pancakes with mashed banana mixed into the batter.",
        ingredients: ["banana", "flour", "milk", "eggs", "sugar"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Mash the banana well for even distribution in the batter!",
        instructions: [
            "Mash banana in a bowl until smooth.",
            "Mix in eggs, milk, and sugar.",
            "Gradually add flour and mix until smooth.",
            "Heat a pan over medium heat with butter.",
            "Pour batter to form pancakes.",
            "Cook until bubbles form, then flip.",
            "Cook until golden on both sides.",
            "Serve with syrup or honey."
        ]
    },
    "Apple Fritters": {
        name: "Apple Fritters",
        description: "Crispy fried apple rings coated in a sweet batter.",
        ingredients: ["apple", "flour", "sugar", "milk", "cinnamon"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Slice apples uniformly for even cooking!",
        instructions: [
            "Peel and core apples, slice into rings.",
            "Mix flour, sugar, cinnamon, and milk to make batter.",
            "Heat oil in a deep pan.",
            "Dip apple rings in batter.",
            "Fry until golden brown on both sides.",
            "Drain on paper towels.",
            "Dust with sugar and serve warm."
        ]
    },
    "Fruit Salad": {
        name: "Fruit Salad",
        description: "Fresh and colorful mix of seasonal fruits.",
        ingredients: ["apple", "banana", "sugar", "lemon", "honey"],
        cookingTime: "15 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Add lemon juice to prevent fruits from browning!",
        instructions: [
            "Wash and prepare all fruits.",
            "Cut apple into bite-sized pieces.",
            "Slice banana into rounds.",
            "Mix lemon juice with honey and sugar for dressing.",
            "Toss all fruits together in a bowl.",
            "Drizzle with dressing and mix gently.",
            "Chill for 30 minutes before serving."
        ]
    },
    "Banana Foster": {
        name: "Banana Foster",
        description: "Warm bananas in a caramel sauce with vanilla ice cream.",
        ingredients: ["banana", "butter", "sugar", "rum", "vanilla"],
        cookingTime: "10 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Cook bananas just until they start to soften!",
        instructions: [
            "Melt butter in a pan over medium heat.",
            "Add sugar and stir until caramelized.",
            "Add vanilla extract and rum.",
            "Slice bananas lengthwise and add to pan.",
            "Cook for 2-3 minutes, turning once.",
            "Serve over vanilla ice cream.",
            "Drizzle with the caramel sauce."
        ]
    },
    "Apple Cinnamon Muffins": {
        name: "Apple Cinnamon Muffins",
        description: "Moist muffins with chunks of apple and warm cinnamon.",
        ingredients: ["apple", "flour", "sugar", "eggs", "cinnamon"],
        cookingTime: "30 minutes",
        servings: "12",
        difficulty: "Easy",
        tip: "Don't overmix the batter - it should be slightly lumpy!",
        instructions: [
            "Preheat oven to 200°C and line muffin tin.",
            "Peel and dice apple into small pieces.",
            "Mix flour, sugar, and cinnamon in a bowl.",
            "Beat eggs and add to dry ingredients.",
            "Fold in diced apples.",
            "Spoon batter into muffin cups.",
            "Bake for 20-25 minutes until golden.",
            "Cool before serving."
        ]
    },
    "Sugar Cookies": {
        name: "Sugar Cookies",
        description: "Classic buttery cookies with a sweet, crisp texture.",
        ingredients: ["flour", "sugar", "butter", "eggs", "vanilla"],
        cookingTime: "30 minutes",
        servings: "24",
        difficulty: "Easy",
        tip: "Chill the dough before baking for better shape retention!",
        instructions: [
            "Cream butter and sugar until fluffy.",
            "Beat in egg and vanilla extract.",
            "Gradually mix in flour until dough forms.",
            "Chill dough for at least 1 hour.",
            "Preheat oven to 180°C.",
            "Roll out dough and cut into shapes.",
            "Bake for 10-12 minutes until edges are golden.",
            "Cool on wire rack before serving."
        ]
    },
    "Samosa": {
        name: "Samosa",
        description: "Crispy Indian pastry filled with spiced potatoes.",
        ingredients: ["potatoes", "flour", "peas", "spices", "onion", "oil"],
        cookingTime: "45 minutes",
        servings: "8-10",
        difficulty: "Medium",
        tip: "Keep the dough soft and pliable for easy folding!",
        instructions: [
            "Make dough with flour, salt, and oil. Rest for 30 minutes.",
            "Boil and mash potatoes until smooth.",
            "Heat oil in a pan and add cumin seeds, then chopped onions.",
            "Add peas, spices (turmeric, coriander, garam masala, red chili powder), and mashed potatoes.",
            "Cook filling until dry and well-seasoned. Let it cool completely.",
            "Roll dough into circles and cut in half to form semicircles.",
            "Form cones from each semicircle and fill with potato mixture.",
            "Seal edges with water and ensure they're tight.",
            "Deep fry in hot oil until golden brown and crispy.",
            "Drain on paper towels and serve hot with chutney."
        ]
    },
    "Pasta Primavera": {
        name: "Pasta Primavera",
        description: "Colorful pasta dish loaded with fresh seasonal vegetables.",
        ingredients: ["pasta", "tomatoes", "zucchini", "peppers", "cheese"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Cook vegetables separately to maintain their individual textures!",
        instructions: [
            "Cook pasta according to package directions until al dente. Drain and reserve 1 cup pasta water.",
            "Heat olive oil in a large pan over medium-high heat.",
            "Add peppers and zucchini, sauté for 3-4 minutes until slightly tender.",
            "Add tomatoes and cook for 2 more minutes.",
            "Add cooked pasta to the pan with vegetables.",
            "Add grated cheese and toss everything together, adding pasta water as needed.",
            "Season with salt, pepper, and fresh herbs. Serve immediately."
        ]
    },
    "Pasta with Tomato Sauce": {
        name: "Pasta with Tomato Sauce",
        description: "Simple yet satisfying pasta with a classic tomato sauce.",
        ingredients: ["pasta", "tomatoes", "garlic", "olive oil", "basil"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Simmer the sauce for at least 30 minutes to develop depth of flavor!",
        instructions: [
            "Heat olive oil in a large pan over medium heat.",
            "Add minced garlic and cook for 1 minute until fragrant.",
            "Add diced tomatoes and bring to a simmer.",
            "Reduce heat to low and simmer for 30 minutes, stirring occasionally.",
            "Cook pasta according to package directions until al dente.",
            "Drain pasta and add to the sauce.",
            "Toss with fresh basil and serve hot."
        ]
    },
    "Tomato Basil Bruschetta": {
        name: "Tomato Basil Bruschetta",
        description: "Classic Italian appetizer with fresh tomatoes, basil, and garlic on toasted bread.",
        ingredients: ["tomatoes", "basil", "bread", "garlic", "olive oil"],
        cookingTime: "15 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Dice tomatoes small and let them marinate for 30 minutes before serving!",
        instructions: [
            "Dice tomatoes into small pieces and place in a bowl.",
            "Add chopped fresh basil, minced garlic, and olive oil.",
            "Season with salt and pepper, then let marinate for 30 minutes.",
            "Slice bread into 1/2 inch thick slices.",
            "Toast bread until golden brown on both sides.",
            "Rub each slice with a garlic clove while still warm.",
            "Top with tomato mixture and drizzle with more olive oil. Serve immediately."
        ]
    },
    "Grilled Cheese Sandwich": {
        name: "Grilled Cheese Sandwich",
        description: "Comfort food classic with melted cheese between crispy bread.",
        ingredients: ["cheese", "bread", "butter"],
        cookingTime: "10 minutes",
        servings: "2",
        difficulty: "Easy",
        tip: "Cook on medium-low heat for perfectly melted cheese without burning!",
        instructions: [
            "Butter one side of each bread slice.",
            "Place one slice butter-side down in a pan over medium-low heat.",
            "Add cheese slices on top of the bread.",
            "Place second bread slice on top, butter-side up.",
            "Cook for 3-4 minutes until golden brown on bottom.",
            "Flip carefully and cook for 3-4 more minutes until golden.",
            "Remove from pan, let cool slightly, cut in half, and serve."
        ]
    },
    "Chicken Club Sandwich": {
        name: "Chicken Club Sandwich",
        description: "Classic sandwich with grilled chicken, lettuce, tomatoes, and mayo.",
        ingredients: ["chicken", "lettuce", "tomatoes", "bread", "mayonnaise"],
        cookingTime: "25 minutes",
        servings: "2",
        difficulty: "Medium",
        tip: "Toast the bread for extra crunch and grill the chicken to perfection!",
        instructions: [
            "Season chicken breast with salt and pepper.",
            "Grill chicken for 6-7 minutes per side until cooked through. Let rest 5 minutes, then slice.",
            "Toast bread slices until golden brown.",
            "Spread mayonnaise on one side of each bread slice.",
            "Layer lettuce, sliced tomatoes, and chicken on bottom slice.",
            "Add second bread slice and top with remaining bread.",
            "Cut diagonally and secure with toothpicks. Serve immediately."
        ]
    },
    "Tomato Soup": {
        name: "Tomato Soup",
        description: "Creamy and warming soup perfect for any season.",
        ingredients: ["tomatoes", "onion", "garlic", "cream", "basil"],
        cookingTime: "40 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Roast the tomatoes first to deepen the flavor!",
        instructions: [
            "Preheat oven to 400°F. Roast tomatoes on a baking sheet for 20 minutes.",
            "Heat oil in a large pot over medium heat. Add diced onion and cook until soft.",
            "Add minced garlic and cook for 1 minute.",
            "Add roasted tomatoes and their juices, bring to a boil.",
            "Reduce heat and simmer for 15 minutes.",
            "Blend soup with an immersion blender until smooth.",
            "Stir in cream and fresh basil. Season with salt and pepper. Serve hot."
        ]
    },
    "Chicken Noodle Soup": {
        name: "Chicken Noodle Soup",
        description: "Hearty and comforting soup with tender chicken and vegetables.",
        ingredients: ["chicken", "noodles", "carrots", "celery", "onion"],
        cookingTime: "45 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Use homemade stock for the richest flavor!",
        instructions: [
            "Heat oil in a large pot. Add diced onion, carrots, and celery. Cook for 5 minutes.",
            "Add chicken pieces and cook until browned.",
            "Add water or stock, bring to a boil, then reduce heat and simmer for 20 minutes.",
            "Remove chicken, shred when cool enough to handle, then return to pot.",
            "Add noodles and cook according to package directions.",
            "Season with salt and pepper. Serve hot with fresh herbs."
        ]
    },
    "Minestrone Soup": {
        name: "Minestrone Soup",
        description: "Classic Italian vegetable soup with beans and pasta.",
        ingredients: ["tomatoes", "beans", "pasta", "zucchini", "carrots"],
        cookingTime: "50 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Let it simmer slowly to develop complex flavors!",
        instructions: [
            "Heat oil in a large pot. Add diced carrots and cook for 5 minutes.",
            "Add diced zucchini and cook for 3 more minutes.",
            "Add canned tomatoes, beans, and vegetable stock. Bring to a boil.",
            "Reduce heat and simmer for 30 minutes.",
            "Add pasta and cook according to package directions.",
            "Season with salt, pepper, and Italian herbs.",
            "Serve hot with grated cheese and fresh basil."
        ]
    },
    "Chicken Parmesan": {
        name: "Chicken Parmesan",
        description: "Breaded chicken topped with marinara sauce and melted cheese.",
        ingredients: ["chicken", "cheese", "tomatoes", "breadcrumbs", "pasta"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Pound the chicken to an even thickness for consistent cooking!",
        instructions: [
            "Preheat oven to 400°F. Pound chicken breasts to even thickness.",
            "Dredge chicken in flour, then beaten eggs, then breadcrumbs.",
            "Heat oil in a pan and cook chicken for 3-4 minutes per side until golden.",
            "Place chicken in a baking dish, top with marinara sauce and cheese.",
            "Bake for 15-20 minutes until cheese is melted and bubbly.",
            "Cook pasta according to package directions.",
            "Serve chicken over pasta with extra sauce. Garnish with fresh basil."
        ]
    },
    "Chicken Stir Fry": {
        name: "Chicken Stir Fry",
        description: "Quick and flavorful Asian-inspired dish with tender chicken and vegetables.",
        ingredients: ["chicken", "peppers", "onion", "garlic", "soy sauce"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Cut the chicken thinly and cook over high heat for best results!",
        instructions: [
            "Cut chicken into thin strips and marinate in soy sauce for 10 minutes.",
            "Heat oil in a wok or large pan over high heat.",
            "Add chicken and stir-fry for 4-5 minutes until cooked through.",
            "Add sliced peppers and onions, stir-fry for 3 minutes.",
            "Add minced garlic and cook for 1 minute.",
            "Add remaining soy sauce and stir everything together.",
            "Serve hot over rice or noodles."
        ]
    },
    "Vegetable Curry": {
        name: "Vegetable Curry",
        description: "Aromatic and spicy curry with mixed vegetables in a rich coconut sauce.",
        ingredients: ["potatoes", "carrots", "peppers", "coconut milk", "curry powder"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Toast the spices before adding to enhance their flavor!",
        instructions: [
            "Heat oil in a large pot. Add diced potatoes and carrots, cook for 5 minutes.",
            "Add sliced peppers and cook for 3 more minutes.",
            "Add curry powder and toast for 1 minute until fragrant.",
            "Pour in coconut milk and bring to a simmer.",
            "Cook for 20 minutes until vegetables are tender.",
            "Season with salt and adjust spices to taste.",
            "Serve hot over rice with fresh cilantro."
        ]
    },
    "Tomato and Cheese Quesadilla": {
        name: "Tomato and Cheese Quesadilla",
        description: "Quick and easy Mexican-inspired dish with melted cheese and tomatoes.",
        ingredients: ["cheese", "tomatoes", "tortilla", "onion", "cilantro"],
        cookingTime: "15 minutes",
        servings: "2",
        difficulty: "Easy",
        tip: "Use a combination of cheeses for better flavor and meltability!",
        instructions: [
            "Heat a large pan over medium heat.",
            "Place one tortilla in the pan.",
            "Sprinkle half the cheese over one half of the tortilla.",
            "Add diced tomatoes and onions on top of cheese.",
            "Fold the tortilla in half and cook for 2-3 minutes per side.",
            "Flip carefully and cook until golden and cheese is melted.",
            "Cut into wedges and serve with cilantro and sour cream."
        ]
    },
    "Chicken Tacos": {
        name: "Chicken Tacos",
        description: "Flavorful tacos with seasoned chicken, fresh vegetables, and salsa.",
        ingredients: ["chicken", "tortilla", "tomatoes", "lettuce", "cheese"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Warm the tortillas before serving for the best texture!",
        instructions: [
            "Season chicken with taco seasoning and cook until done. Let rest, then slice.",
            "Warm tortillas in a dry pan or microwave.",
            "Dice tomatoes and shred lettuce.",
            "Assemble tacos with chicken, lettuce, tomatoes, and cheese.",
            "Add salsa, sour cream, or other toppings as desired.",
            "Serve immediately with lime wedges."
        ]
    },
    "Guacamole": {
        name: "Guacamole",
        description: "Fresh and creamy avocado dip perfect for dipping or spreading.",
        ingredients: ["avocado", "tomatoes", "onion", "lime", "cilantro"],
        cookingTime: "10 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Add the lime juice immediately to prevent browning!",
        instructions: [
            "Cut avocados in half, remove pits, and scoop flesh into a bowl.",
            "Mash avocados with a fork to desired consistency.",
            "Add diced tomatoes and finely diced onion.",
            "Squeeze fresh lime juice over the mixture.",
            "Add chopped cilantro and mix well.",
            "Season with salt and pepper to taste.",
            "Serve immediately with tortilla chips or as a topping."
        ]
    },
    "Vegetable Spring Rolls": {
        name: "Vegetable Spring Rolls",
        description: "Crispy rolls filled with fresh vegetables and served with dipping sauce.",
        ingredients: ["carrots", "cabbage", "peppers", "wrappers", "soy sauce"],
        cookingTime: "30 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Keep the wrappers covered to prevent them from drying out!",
        instructions: [
            "Julienne carrots, cabbage, and peppers into thin strips.",
            "Heat oil in a pan and stir-fry vegetables for 2-3 minutes until slightly soft.",
            "Let vegetables cool completely.",
            "Place a wrapper on a flat surface, add filling near one edge.",
            "Fold sides in, then roll tightly, sealing the edge with water.",
            "Heat oil in a deep pan and fry spring rolls until golden and crispy.",
            "Drain on paper towels and serve hot with soy sauce or sweet chili sauce."
        ]
    },
    "Cheesy Baked Tomatoes": {
        name: "Cheesy Baked Tomatoes",
        description: "Oven-baked tomatoes topped with melted cheese and herbs.",
        ingredients: ["tomatoes", "cheese", "breadcrumbs", "herbs", "garlic"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Choose ripe but firm tomatoes that hold their shape when baked!",
        instructions: [
            "Preheat oven to 375°F.",
            "Slice tomatoes into thick rounds and place on a baking sheet.",
            "Mix breadcrumbs, grated cheese, minced garlic, and herbs.",
            "Sprinkle the mixture over tomatoes.",
            "Drizzle with olive oil and season with salt and pepper.",
            "Bake for 15-20 minutes until cheese is melted and golden.",
            "Serve hot as a side dish or appetizer."
        ]
    },
    "Cheese and Tomato Tart": {
        name: "Cheese and Tomato Tart",
        description: "Elegant tart with a flaky crust, creamy cheese, and fresh tomatoes.",
        ingredients: ["cheese", "tomatoes", "pastry", "eggs", "herbs"],
        cookingTime: "50 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Pre-bake the crust to prevent a soggy bottom!",
        instructions: [
            "Preheat oven to 400°F. Roll out pastry and fit into a tart pan.",
            "Prick the bottom with a fork and bake for 10 minutes.",
            "Mix eggs, cream, and grated cheese in a bowl.",
            "Slice tomatoes and arrange in the pre-baked crust.",
            "Pour cheese mixture over tomatoes.",
            "Bake for 30-35 minutes until set and golden.",
            "Let cool slightly, garnish with fresh herbs, and serve."
        ]
    },
    "Chicken Lasagna": {
        name: "Chicken Lasagna",
        description: "Layered Italian casserole with pasta, cheese, chicken, and tomato sauce.",
        ingredients: ["pasta", "cheese", "tomatoes", "chicken", "onion"],
        cookingTime: "75 minutes",
        servings: "8",
        difficulty: "Medium",
        tip: "Let it rest for 15 minutes before cutting for clean slices!",
        instructions: [
            "Preheat oven to 375°F. Cook lasagna noodles according to package directions.",
            "Cook chicken and shred. Make tomato sauce with onions and tomatoes.",
            "Mix ricotta cheese with eggs and herbs.",
            "Layer sauce, noodles, cheese mixture, chicken, and mozzarella.",
            "Repeat layers, ending with cheese on top.",
            "Cover with foil and bake for 45 minutes. Remove foil and bake 15 more minutes.",
            "Let rest for 15 minutes before serving."
        ]
    },
    "Stuffed Tomatoes": {
        name: "Stuffed Tomatoes",
        description: "Hollowed tomatoes filled with a savory rice and cheese mixture.",
        ingredients: ["tomatoes", "rice", "cheese", "herbs", "onion"],
        cookingTime: "50 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Scoop out the seeds carefully to avoid breaking the tomato shell!",
        instructions: [
            "Preheat oven to 375°F. Cut tops off tomatoes and scoop out seeds and pulp.",
            "Cook rice until tender. Sauté diced onion until soft.",
            "Mix rice, onion, grated cheese, herbs, and tomato pulp.",
            "Season with salt and pepper.",
            "Stuff the tomato shells with the rice mixture.",
            "Place in a baking dish and bake for 30-35 minutes.",
            "Serve hot as a main dish or side."
        ]
    },
    "Risotto": {
        name: "Risotto",
        description: "Creamy Italian rice dish cooked slowly with broth and cheese.",
        ingredients: ["rice", "cheese", "onion", "broth", "butter"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Add the broth gradually and stir constantly for the creamiest texture!",
        instructions: [
            "Heat broth in a separate pot and keep warm.",
            "Heat butter in a large pan. Add diced onion and cook until soft.",
            "Add rice and toast for 2 minutes until translucent.",
            "Add a ladle of warm broth and stir until absorbed.",
            "Continue adding broth one ladle at a time, stirring constantly.",
            "Cook for 20-25 minutes until rice is creamy and al dente.",
            "Remove from heat, stir in butter and grated cheese. Serve immediately."
        ]
    },
    "Tomato and Mozzarella Skewers": {
        name: "Tomato and Mozzarella Skewers",
        description: "Fun appetizer with cherry tomatoes, mozzarella balls, and basil.",
        ingredients: ["tomatoes", "cheese", "basil", "olive oil", "balsamic"],
        cookingTime: "15 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Use a variety of tomato sizes for visual interest!",
        instructions: [
            "Thread cherry tomatoes, mozzarella balls, and basil leaves onto skewers.",
            "Alternate ingredients for a colorful presentation.",
            "Arrange skewers on a serving platter.",
            "Drizzle with olive oil and balsamic vinegar.",
            "Season with salt and pepper.",
            "Let marinate for 10 minutes before serving.",
            "Serve as an appetizer or light snack."
        ]
    },
    "Omelette": {
        name: "Omelette",
        description: "Fluffy eggs filled with cheese and vegetables for a perfect breakfast.",
        ingredients: ["eggs", "cheese", "peppers", "onion", "butter"],
        cookingTime: "10 minutes",
        servings: "1",
        difficulty: "Easy",
        tip: "Cook on low heat and don't over-stir for the fluffiest omelette!",
        instructions: [
            "Beat eggs with a pinch of salt and pepper.",
            "Heat butter in a non-stick pan over low heat.",
            "Pour in eggs and let set for 1 minute.",
            "Add diced peppers, onions, and cheese on one half.",
            "Gently lift edges and let uncooked eggs flow underneath.",
            "When almost set, fold the empty half over the filling.",
            "Slide onto a plate and serve immediately."
        ]
    },
    "Scrambled Eggs": {
        name: "Scrambled Eggs",
        description: "Creamy scrambled eggs with herbs and cheese.",
        ingredients: ["eggs", "butter", "cheese", "herbs", "cream"],
        cookingTime: "8 minutes",
        servings: "2",
        difficulty: "Easy",
        tip: "Remove from heat just before they're done - they'll finish cooking off the heat!",
        instructions: [
            "Beat eggs with cream, salt, and pepper.",
            "Heat butter in a pan over medium-low heat.",
            "Pour in eggs and cook slowly, stirring gently.",
            "When eggs start to set, add grated cheese and herbs.",
            "Continue stirring until eggs are creamy but not dry.",
            "Remove from heat just before fully set.",
            "Serve immediately on toast or with breakfast sides."
        ]
    },
    "Roasted Vegetables": {
        name: "Roasted Vegetables",
        description: "Colorful medley of vegetables roasted to perfection with herbs.",
        ingredients: ["carrots", "peppers", "zucchini", "olive oil", "herbs"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Cut vegetables to similar sizes for even cooking!",
        instructions: [
            "Preheat oven to 425°F.",
            "Cut all vegetables into similar-sized pieces.",
            "Toss vegetables with olive oil, salt, pepper, and herbs.",
            "Spread in a single layer on a baking sheet.",
            "Roast for 25-30 minutes, stirring halfway through.",
            "Cook until vegetables are tender and slightly caramelized.",
            "Serve hot as a side dish."
        ]
    },
    "Garlic Bread": {
        name: "Garlic Bread",
        description: "Crispy bread brushed with garlic butter and herbs.",
        ingredients: ["bread", "garlic", "butter", "herbs", "cheese"],
        cookingTime: "15 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Toast until golden brown for the perfect crunch!",
        instructions: [
            "Preheat oven to 400°F.",
            "Mix softened butter with minced garlic and herbs.",
            "Slice bread diagonally, but not all the way through.",
            "Spread garlic butter mixture between slices and on top.",
            "Sprinkle with grated cheese.",
            "Wrap in foil and bake for 10 minutes.",
            "Open foil and bake 5 more minutes until golden. Serve hot."
        ]
    },
    "Vegetable Frittata": {
        name: "Vegetable Frittata",
        description: "Italian-style egg dish with vegetables and cheese, perfect for any meal.",
        ingredients: ["eggs", "peppers", "onion", "cheese", "zucchini"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Start on the stovetop and finish in the oven for even cooking!",
        instructions: [
            "Preheat oven to 375°F. Sauté diced vegetables until soft.",
            "Beat eggs with salt, pepper, and grated cheese.",
            "Pour eggs over vegetables in an oven-safe pan.",
            "Cook on stovetop for 3-4 minutes until edges set.",
            "Transfer to oven and bake for 12-15 minutes until set.",
            "Let cool slightly before cutting into wedges.",
            "Serve warm or at room temperature."
        ]
    },
    "Chicken Salad": {
        name: "Chicken Salad",
        description: "Creamy salad with tender chicken, vegetables, and herbs.",
        ingredients: ["chicken", "mayonnaise", "celery", "onion", "herbs"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use leftover roasted chicken for the best flavor!",
        instructions: [
            "Cook and shred chicken, or use leftover chicken.",
            "Dice celery and onion into small pieces.",
            "Mix chicken, celery, and onion in a bowl.",
            "Add mayonnaise and mix until well combined.",
            "Season with salt, pepper, and fresh herbs.",
            "Chill for at least 30 minutes before serving.",
            "Serve on bread, in a wrap, or over lettuce."
        ]
    },
    "Chicken Stew": {
        name: "Chicken Stew",
        description: "Hearty and comforting stew with tender chicken and root vegetables.",
        ingredients: ["chicken", "carrots", "potatoes", "onion", "broth"],
        cookingTime: "60 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Cook low and slow for the most tender chicken!",
        instructions: [
            "Heat oil in a large pot. Brown chicken pieces on all sides.",
            "Remove chicken and set aside. Add diced onion and cook until soft.",
            "Add diced carrots and potatoes, cook for 5 minutes.",
            "Return chicken to pot, add broth, and bring to a boil.",
            "Reduce heat and simmer for 45 minutes until chicken is tender.",
            "Season with salt, pepper, and herbs.",
            "Serve hot with crusty bread."
        ]
    },
    "Fish Tacos": {
        name: "Fish Tacos",
        description: "Light and fresh tacos with crispy fish and zesty toppings.",
        ingredients: ["fish", "tortilla", "cabbage", "lime", "cilantro"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Pat the fish dry before cooking for the crispiest texture!",
        instructions: [
            "Season fish fillets with salt, pepper, and spices.",
            "Heat oil in a pan and cook fish for 3-4 minutes per side until crispy.",
            "Shred cabbage and mix with lime juice and cilantro.",
            "Warm tortillas in a dry pan.",
            "Flake cooked fish into pieces.",
            "Assemble tacos with fish, cabbage slaw, and additional toppings.",
            "Serve immediately with lime wedges."
        ]
    },
    "Quiche": {
        name: "Quiche",
        description: "Savory pie with eggs, cheese, and vegetables in a flaky crust.",
        ingredients: ["eggs", "cheese", "pastry", "onion", "cream"],
        cookingTime: "60 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Bake until the center is just set - it will continue cooking as it cools!",
        instructions: [
            "Preheat oven to 375°F. Line a pie dish with pastry.",
            "Sauté diced onion until soft and let cool.",
            "Beat eggs with cream, salt, and pepper.",
            "Add grated cheese and cooked onion to egg mixture.",
            "Pour into pastry shell and smooth the top.",
            "Bake for 40-45 minutes until set and golden.",
            "Let cool for 10 minutes before slicing and serving."
        ]
    },
    "Pad Thai": {
        name: "Pad Thai",
        description: "Classic Thai stir-fried noodles with tamarind, fish sauce, and peanuts.",
        ingredients: ["rice noodles", "chicken", "eggs", "bean sprouts", "peanuts", "lime"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Soak rice noodles in warm water before cooking for the best texture!",
        instructions: [
            "Soak rice noodles in warm water for 30 minutes until pliable.",
            "Heat oil in a wok. Add chicken and cook until done.",
            "Push chicken to one side, add beaten eggs and scramble.",
            "Add drained noodles and stir-fry for 2 minutes.",
            "Add tamarind paste, fish sauce, and sugar.",
            "Add bean sprouts and green onions, toss everything together.",
            "Serve hot with crushed peanuts and lime wedges."
        ]
    },
    "Green Curry": {
        name: "Green Curry",
        description: "Spicy Thai curry with coconut milk, green chilies, and vegetables.",
        ingredients: ["coconut milk", "green chilies", "chicken", "eggplant", "basil", "rice"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Use fresh Thai basil for authentic flavor!",
        instructions: [
            "Heat coconut milk in a pot and add green curry paste.",
            "Add chicken pieces and cook until almost done.",
            "Add sliced eggplant and cook for 5 minutes.",
            "Add remaining coconut milk and bring to a simmer.",
            "Season with fish sauce and palm sugar.",
            "Add Thai basil leaves just before serving.",
            "Serve hot over steamed rice."
        ]
    },
    "Tom Yum Soup": {
        name: "Tom Yum Soup",
        description: "Hot and sour Thai soup with lemongrass, lime, and shrimp.",
        ingredients: ["shrimp", "lemongrass", "lime", "mushrooms", "chili", "coconut milk"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Add lime juice at the end to preserve the fresh citrus flavor!",
        instructions: [
            "Heat stock in a pot and add bruised lemongrass and galangal.",
            "Add kaffir lime leaves and mushrooms, simmer for 5 minutes.",
            "Add shrimp and cook until pink, about 3 minutes.",
            "Add fish sauce and lime juice to taste.",
            "Add chili paste and coconut milk if desired.",
            "Remove from heat and garnish with cilantro.",
            "Serve hot immediately."
        ]
    },
    "Kimchi Fried Rice": {
        name: "Kimchi Fried Rice",
        description: "Spicy Korean fried rice with fermented kimchi, eggs, and chicken.",
        ingredients: ["rice", "kimchi", "eggs", "chicken", "sesame oil", "green onions"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use day-old rice for the best texture!",
        instructions: [
            "Heat oil in a pan and cook chicken until done.",
            "Add kimchi and stir-fry for 2 minutes.",
            "Add day-old rice and break up any clumps.",
            "Stir-fry until rice is heated through.",
            "Push rice to one side, add beaten eggs and scramble.",
            "Mix everything together and drizzle with sesame oil.",
            "Garnish with green onions and serve hot."
        ]
    },
    "Chicken Bulgogi": {
        name: "Chicken Bulgogi",
        description: "Marinated Korean chicken with soy sauce, garlic, and pear.",
        ingredients: ["chicken", "soy sauce", "garlic", "pear", "onion", "sesame oil"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Thinly slice the chicken and marinate overnight for maximum flavor!",
        instructions: [
            "Thinly slice chicken and grate pear.",
            "Mix soy sauce, garlic, pear, sugar, and sesame oil for marinade.",
            "Marinate chicken for at least 2 hours, preferably overnight.",
            "Heat oil in a pan and cook chicken until caramelized.",
            "Add sliced onions and cook until soft.",
            "Garnish with sesame seeds and green onions.",
            "Serve hot with rice and kimchi."
        ]
    },
    "Bibimbap": {
        name: "Bibimbap",
        description: "Korean rice bowl with vegetables, chicken, and gochujang sauce.",
        ingredients: ["rice", "chicken", "carrots", "spinach", "eggs", "gochujang"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Arrange vegetables separately for a beautiful presentation!",
        instructions: [
            "Cook rice and keep warm. Prepare vegetables separately.",
            "Sauté spinach, carrots, and other vegetables individually.",
            "Cook chicken and slice. Fry eggs sunny-side up.",
            "Arrange rice in bowls and top with vegetables and chicken.",
            "Place fried egg on top.",
            "Serve with gochujang sauce on the side.",
            "Mix everything together before eating."
        ]
    },
    "Chicken Enchiladas": {
        name: "Chicken Enchiladas",
        description: "Rolled tortillas with chicken, cheese, and spicy sauce.",
        ingredients: ["chicken", "tortillas", "cheese", "tomatoes", "onion", "chilies"],
        cookingTime: "50 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Warm tortillas before rolling to prevent cracking!",
        instructions: [
            "Cook and shred chicken. Make enchilada sauce with tomatoes and chilies.",
            "Preheat oven to 375°F.",
            "Warm tortillas slightly to make them pliable.",
            "Fill each tortilla with chicken, cheese, and onions.",
            "Roll tightly and place seam-side down in a baking dish.",
            "Pour sauce over enchiladas and top with more cheese.",
            "Bake for 25 minutes until bubbly. Serve hot."
        ]
    },
    "Chiles Rellenos": {
        name: "Chiles Rellenos",
        description: "Stuffed poblano peppers with cheese, battered and fried.",
        ingredients: ["poblano peppers", "cheese", "eggs", "flour", "tomatoes", "onion"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Roast and peel the peppers for the best flavor!",
        instructions: [
            "Roast poblano peppers until charred, then peel.",
            "Make a slit and remove seeds carefully.",
            "Stuff with cheese and close with toothpicks.",
            "Dredge in flour, then beaten eggs.",
            "Fry in hot oil until golden and crispy.",
            "Make tomato sauce with onions and chilies.",
            "Serve peppers with sauce and garnish with cheese."
        ]
    },
    "Mole Poblano": {
        name: "Mole Poblano",
        description: "Rich Mexican sauce with chocolate, chilies, and spices.",
        ingredients: ["chicken", "chocolate", "chilies", "tomatoes", "onion", "garlic"],
        cookingTime: "90 minutes",
        servings: "6",
        difficulty: "Hard",
        tip: "Toast the spices before blending for deeper flavor!",
        instructions: [
            "Toast dried chilies, seeds, and spices until fragrant.",
            "Soak chilies in hot water until soft.",
            "Blend chilies with tomatoes, onions, garlic, and spices.",
            "Strain the mixture and cook in oil until thickened.",
            "Add chocolate and cook until melted and smooth.",
            "Add cooked chicken and simmer for 30 minutes.",
            "Serve hot over rice with warm tortillas."
        ]
    },
    "Hummus": {
        name: "Hummus",
        description: "Creamy chickpea dip with tahini, lemon, and garlic.",
        ingredients: ["chickpeas", "tahini", "lemon", "garlic", "olive oil", "paprika"],
        cookingTime: "15 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Use canned chickpeas and reserve the liquid for extra creaminess!",
        instructions: [
            "Drain chickpeas, reserving the liquid.",
            "Blend chickpeas with tahini, lemon juice, and garlic.",
            "Add reserved liquid gradually until smooth and creamy.",
            "Season with salt and blend again.",
            "Transfer to a serving bowl.",
            "Drizzle with olive oil and sprinkle with paprika.",
            "Serve with pita bread or vegetables."
        ]
    },
    "Falafel": {
        name: "Falafel",
        description: "Crispy fried chickpea balls with herbs and spices.",
        ingredients: ["chickpeas", "onion", "garlic", "parsley", "cumin", "flour"],
        cookingTime: "45 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Soak dried chickpeas overnight - don't use canned!",
        instructions: [
            "Soak dried chickpeas overnight, then drain.",
            "Blend chickpeas with onion, garlic, and parsley.",
            "Add spices, salt, and a little flour.",
            "Form mixture into small balls or patties.",
            "Heat oil and fry falafel until golden and crispy.",
            "Drain on paper towels.",
            "Serve hot in pita bread with tahini sauce and vegetables."
        ]
    },
    "Shawarma": {
        name: "Shawarma",
        description: "Marinated meat with spices, served in pita bread.",
        ingredients: ["chicken", "yogurt", "garlic", "lemon", "cumin", "pita bread"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Marinate the meat for at least 4 hours for best results!",
        instructions: [
            "Mix yogurt, garlic, lemon, and spices for marinade.",
            "Marinate chicken strips for at least 4 hours.",
            "Cook chicken on a grill or in a hot pan until done.",
            "Slice chicken into thin strips.",
            "Warm pita bread and fill with chicken.",
            "Add vegetables and tahini sauce.",
            "Roll and serve hot."
        ]
    },
    "Sushi Rolls": {
        name: "Sushi Rolls",
        description: "Rice and seaweed rolls with fish and vegetables.",
        ingredients: ["rice", "seaweed", "fish", "cucumber", "avocado", "soy sauce"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Hard",
        tip: "Keep your hands wet when working with sushi rice!",
        instructions: [
            "Cook sushi rice and season with rice vinegar.",
            "Let rice cool to room temperature.",
            "Place nori on a bamboo mat, shiny side down.",
            "Spread rice evenly, leaving a border at the top.",
            "Add fish and vegetables in a line.",
            "Roll tightly using the mat, pressing firmly.",
            "Slice with a sharp wet knife and serve with soy sauce."
        ]
    },
    "Chicken Ramen": {
        name: "Chicken Ramen",
        description: "Japanese noodle soup with rich broth, chicken, and toppings.",
        ingredients: ["noodles", "chicken", "eggs", "soy sauce", "green onions", "mushrooms"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Soft-boil the eggs and marinate them in soy sauce!",
        instructions: [
            "Make a rich chicken broth by simmering chicken bones.",
            "Cook ramen noodles according to package directions.",
            "Soft-boil eggs and marinate in soy sauce.",
            "Cook chicken and slice. Prepare mushrooms and green onions.",
            "Assemble bowls with noodles, broth, and chicken.",
            "Add egg, mushrooms, and green onions as toppings.",
            "Serve hot immediately."
        ]
    },
    "Tempura": {
        name: "Tempura",
        description: "Light and crispy Japanese fried vegetables and shrimp.",
        ingredients: ["shrimp", "vegetables", "flour", "eggs", "ice water", "oil"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Keep the batter ice-cold for the crispiest tempura!",
        instructions: [
            "Prepare vegetables and shrimp, pat dry completely.",
            "Mix ice-cold water with egg yolks.",
            "Add flour and mix briefly - don't overmix!",
            "Heat oil to 350°F.",
            "Dip ingredients in batter and fry until golden.",
            "Drain on paper towels.",
            "Serve immediately with tempura dipping sauce."
        ]
    },
    "Kung Pao Chicken": {
        name: "Kung Pao Chicken",
        description: "Spicy Sichuan dish with chicken, peanuts, and vegetables.",
        ingredients: ["chicken", "peanuts", "chilies", "soy sauce", "ginger", "garlic"],
        cookingTime: "25 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Toast the peanuts for extra crunch and flavor!",
        instructions: [
            "Cut chicken into cubes and marinate in soy sauce.",
            "Toast peanuts in a dry pan until golden.",
            "Heat oil in a wok and stir-fry chicken until cooked.",
            "Add ginger, garlic, and dried chilies.",
            "Add vegetables and stir-fry quickly.",
            "Add soy sauce, vinegar, and sugar.",
            "Toss with peanuts and serve hot over rice."
        ]
    },
    "Mapo Tofu": {
        name: "Mapo Tofu",
        description: "Spicy Sichuan tofu with ground chicken and fermented beans.",
        ingredients: ["tofu", "chicken", "fermented beans", "chilies", "ginger", "rice"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Use soft tofu and handle gently to prevent breaking!",
        instructions: [
            "Cut tofu into cubes and blanch in salted water.",
            "Cook ground chicken until browned.",
            "Add fermented beans, chilies, and ginger.",
            "Add stock and bring to a simmer.",
            "Gently add tofu and simmer for 5 minutes.",
            "Thicken with cornstarch slurry.",
            "Garnish with green onions and serve over rice."
        ]
    },
    "Crispy Chicken": {
        name: "Crispy Chicken",
        description: "Crispy chicken with pancakes, hoisin sauce, and vegetables.",
        ingredients: ["chicken", "pancakes", "hoisin sauce", "cucumber", "green onions", "sugar"],
        cookingTime: "60 minutes",
        servings: "6",
        difficulty: "Hard",
        tip: "Marinate the chicken overnight for the best flavor!",
        instructions: [
            "Marinate chicken in a mixture of spices and sugar overnight.",
            "Hang chicken to dry for several hours.",
            "Roast chicken until skin is crispy and golden.",
            "Make thin pancakes by steaming batter.",
            "Slice chicken and serve with pancakes.",
            "Add cucumber, green onions, and hoisin sauce.",
            "Wrap and serve hot."
        ]
    },
    "Coq au Vin": {
        name: "Coq au Vin",
        description: "French chicken braised in wine with mushrooms and vegetables.",
        ingredients: ["chicken", "wine", "mushrooms", "carrots", "onion", "garlic"],
        cookingTime: "90 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Use a good quality wine - you'll taste it in the final dish!",
        instructions: [
            "Brown chicken pieces in a large pot.",
            "Remove chicken and sauté vegetables.",
            "Add wine and bring to a boil.",
            "Return chicken and add herbs.",
            "Simmer for 1 hour until chicken is tender.",
            "Add mushrooms and cook for 10 more minutes.",
            "Serve hot with crusty bread."
        ]
    },
    "Ratatouille": {
        name: "Ratatouille",
        description: "Provençal stewed vegetable dish with tomatoes and herbs.",
        ingredients: ["tomatoes", "eggplant", "zucchini", "peppers", "onion", "herbs"],
        cookingTime: "60 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Cook each vegetable separately before combining for best texture!",
        instructions: [
            "Sauté each vegetable separately until tender.",
            "Layer vegetables in a large pot.",
            "Add tomatoes and herbs.",
            "Simmer gently for 30 minutes.",
            "Season with salt and pepper.",
            "Serve hot or at room temperature.",
            "Garnish with fresh basil."
        ]
    },
    "Bouillabaisse": {
        name: "Bouillabaisse",
        description: "Provençal fish stew with saffron and various seafood.",
        ingredients: ["fish", "mussels", "shrimp", "saffron", "tomatoes", "fennel"],
        cookingTime: "45 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Use a variety of fish for the most complex flavor!",
        instructions: [
            "Make a rich fish stock with fish bones and vegetables.",
            "Add saffron and tomatoes to the stock.",
            "Add firm fish and cook for 5 minutes.",
            "Add delicate fish and shellfish.",
            "Cook until mussels open and fish is done.",
            "Serve hot with rouille and crusty bread.",
            "Ladle broth over fish in bowls."
        ]
    },
    "Moussaka": {
        name: "Moussaka",
        description: "Greek layered casserole with eggplant, chicken, and béchamel.",
        ingredients: ["eggplant", "chicken", "tomatoes", "onion", "cheese", "flour"],
        cookingTime: "90 minutes",
        servings: "8",
        difficulty: "Hard",
        tip: "Salt the eggplant before cooking to remove bitterness!",
        instructions: [
            "Slice eggplant and salt to remove bitterness.",
            "Cook eggplant until tender.",
            "Cook chicken with tomatoes and onions.",
            "Make béchamel sauce with butter, flour, and milk.",
            "Layer eggplant, chicken, and sauce in a baking dish.",
            "Top with béchamel and cheese.",
            "Bake for 45 minutes until golden. Let rest before serving."
        ]
    },
    "Paella": {
        name: "Paella",
        description: "Spanish rice dish with saffron, seafood, and vegetables.",
        ingredients: ["rice", "shrimp", "mussels", "chicken", "saffron", "peppers"],
        cookingTime: "50 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Don't stir the rice after adding liquid - let it form a crust!",
        instructions: [
            "Heat oil in a large paella pan.",
            "Cook chicken and seafood, then set aside.",
            "Add rice and toast for 2 minutes.",
            "Add saffron-infused stock and peppers.",
            "Cook without stirring for 20 minutes.",
            "Add seafood back and cook 5 more minutes.",
            "Let rest 5 minutes, then serve from the pan."
        ]
    },
    "Chicken Pho": {
        name: "Chicken Pho",
        description: "Vietnamese noodle soup with chicken, herbs, and spices.",
        ingredients: ["chicken", "rice noodles", "onion", "ginger", "cinnamon", "star anise"],
        cookingTime: "180 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Simmer the broth for at least 3 hours for the richest flavor!",
        instructions: [
            "Make a rich broth by simmering chicken bones with spices.",
            "Add charred onion and ginger to the broth.",
            "Simmer for at least 3 hours, skimming as needed.",
            "Strain broth and season with fish sauce.",
            "Cook rice noodles and chicken separately.",
            "Assemble bowls with noodles, chicken, and broth.",
            "Serve with fresh herbs, bean sprouts, and lime."
        ]
    },
    "Banh Mi": {
        name: "Banh Mi",
        description: "Vietnamese sandwich with pickled vegetables and chicken.",
        ingredients: ["bread", "chicken", "carrots", "cucumber", "cilantro", "mayonnaise"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Pickle the vegetables at least 30 minutes before serving!",
        instructions: [
            "Pickle carrots and daikon in vinegar and sugar.",
            "Cook chicken and slice thinly.",
            "Slice bread and toast lightly.",
            "Spread mayonnaise and pâté on bread.",
            "Layer chicken, pickled vegetables, and cucumber.",
            "Add fresh cilantro and chilies.",
            "Serve immediately."
        ]
    },
    "Dal Tadka": {
        name: "Dal Tadka",
        description: "Classic Indian lentil dish with tempering of spices.",
        ingredients: ["toor dal", "onion", "tomatoes", "garlic", "cumin", "turmeric"],
        cookingTime: "40 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Don't skip the tempering (tadka) - it's the soul of the dish!",
        instructions: [
            "Cook toor dal with turmeric and salt until soft.",
            "Heat oil in a pan and add cumin seeds.",
            "Add chopped onions and cook until golden.",
            "Add tomatoes and cook until soft.",
            "Add garlic and cook for 1 minute.",
            "Pour the tempering over the cooked dal.",
            "Garnish with cilantro and serve hot with rice."
        ]
    },
    "Dal Fry": {
        name: "Dal Fry",
        description: "Crispy fried dal with onions, tomatoes, and aromatic spices.",
        ingredients: ["toor dal", "onion", "tomatoes", "garlic", "ginger", "spices"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Fry the dal until golden brown for the best flavor!",
        instructions: [
            "Cook toor dal until soft and mushy.",
            "Heat oil and fry dal until golden brown.",
            "Add chopped onions and cook until translucent.",
            "Add tomatoes, ginger, and garlic.",
            "Add spices and cook until oil separates.",
            "Add the fried dal and mix well.",
            "Simmer for 10 minutes and serve hot."
        ]
    },
    "Chana Dal": {
        name: "Chana Dal",
        description: "Split chickpea dal cooked with spices and herbs.",
        ingredients: ["chana dal", "onion", "tomatoes", "ginger", "garlic", "spices"],
        cookingTime: "50 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Soak the dal for at least 2 hours before cooking!",
        instructions: [
            "Soak chana dal for 2 hours, then drain.",
            "Cook dal with turmeric until soft.",
            "Heat oil and add whole spices.",
            "Add onions and cook until golden.",
            "Add tomatoes, ginger, and garlic.",
            "Add cooked dal and simmer for 15 minutes.",
            "Garnish with cilantro and serve."
        ]
    },
    "Masoor Dal": {
        name: "Masoor Dal",
        description: "Red lentil dal with simple spices - a comfort food staple.",
        ingredients: ["masoor dal", "onion", "tomatoes", "turmeric", "cumin", "garlic"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Cook until the dal is completely soft and mushy!",
        instructions: [
            "Wash masoor dal and cook with turmeric.",
            "Heat oil and add cumin seeds.",
            "Add chopped onions and cook until soft.",
            "Add tomatoes and cook until mushy.",
            "Add garlic and cook for 1 minute.",
            "Mix in cooked dal and simmer for 10 minutes.",
            "Season with salt and serve hot."
        ]
    },
    "Dal Makhani": {
        name: "Dal Makhani",
        description: "Creamy Indian lentil curry with butter and cream.",
        ingredients: ["black lentils", "kidney beans", "butter", "cream", "tomatoes", "spices"],
        cookingTime: "90 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Simmer the dal for at least an hour for the creamiest texture!",
        instructions: [
            "Soak black lentils and kidney beans overnight.",
            "Cook lentils and beans until very soft.",
            "Heat butter and add spices.",
            "Add tomatoes and cook until soft.",
            "Add cooked lentils and beans.",
            "Simmer for at least 1 hour, stirring occasionally.",
            "Add cream and butter before serving. Serve hot."
        ]
    },
    "Biryani": {
        name: "Biryani",
        description: "Fragrant Indian rice dish with spices and meat.",
        ingredients: ["rice", "chicken", "yogurt", "saffron", "onion", "spices"],
        cookingTime: "75 minutes",
        servings: "6",
        difficulty: "Hard",
        tip: "Layer the rice and meat for authentic biryani texture!",
        instructions: [
            "Marinate chicken in yogurt and spices for 2 hours.",
            "Cook chicken until partially done.",
            "Parboil rice with whole spices.",
            "Layer rice and chicken in a heavy-bottomed pot.",
            "Add saffron-soaked milk and fried onions.",
            "Seal with foil and cook on dum for 30 minutes.",
            "Mix gently and serve hot with raita."
        ]
    },
    "Aloo Gobi": {
        name: "Aloo Gobi",
        description: "Classic Indian dish with potatoes and cauliflower.",
        ingredients: ["potatoes", "cauliflower", "onion", "tomatoes", "turmeric", "cumin"],
        cookingTime: "35 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Don't overcook the cauliflower - it should have a slight crunch!",
        instructions: [
            "Cut potatoes and cauliflower into florets.",
            "Heat oil and add cumin seeds.",
            "Add onions and cook until golden.",
            "Add tomatoes and spices.",
            "Add potatoes and cook for 5 minutes.",
            "Add cauliflower and cook until tender but crisp.",
            "Garnish with cilantro and serve hot."
        ]
    },
    "Chole": {
        name: "Chole",
        description: "Spicy chickpea curry with onions, tomatoes, and Indian spices.",
        ingredients: ["chickpeas", "onion", "tomatoes", "ginger", "garlic", "spices"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Soak chickpeas overnight and pressure cook for the best texture!",
        instructions: [
            "Soak chickpeas overnight, then pressure cook until soft.",
            "Heat oil and add whole spices.",
            "Add onions and cook until golden brown.",
            "Add tomatoes, ginger, and garlic.",
            "Add spices and cook until oil separates.",
            "Add cooked chickpeas and simmer for 20 minutes.",
            "Garnish with onions and serve with bhature."
        ]
    },
    "Rajma": {
        name: "Rajma",
        description: "Kidney bean curry from North India, served with rice.",
        ingredients: ["kidney beans", "onion", "tomatoes", "ginger", "garlic", "spices"],
        cookingTime: "90 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "The longer you simmer, the better the flavor develops!",
        instructions: [
            "Soak kidney beans overnight, then pressure cook.",
            "Heat oil and add whole spices.",
            "Add onions and cook until golden.",
            "Add tomatoes, ginger, and garlic.",
            "Add spices and cook until oil separates.",
            "Add cooked beans and simmer for 30 minutes.",
            "Serve hot with steamed rice and lemon."
        ]
    },
    "Malai Kofta": {
        name: "Malai Kofta",
        description: "Creamy curry with soft vegetable balls in rich tomato-based gravy.",
        ingredients: ["potatoes", "paneer", "cashews", "cream", "tomatoes", "spices"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Make sure the kofta balls are well-binded to prevent breaking!",
        instructions: [
            "Mix mashed potatoes, grated paneer, and spices.",
            "Form into balls and deep fry until golden.",
            "Make gravy with tomatoes, cashews, and spices.",
            "Add cream to the gravy.",
            "Gently add kofta balls to the gravy.",
            "Simmer for 5 minutes.",
            "Garnish with cream and serve hot."
        ]
    },
    "Chicken Curry": {
        name: "Chicken Curry",
        description: "Classic Indian chicken curry with onions, tomatoes, and spices.",
        ingredients: ["chicken", "onion", "tomatoes", "ginger", "garlic", "spices"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Marinate the chicken for at least 30 minutes for tender meat!",
        instructions: [
            "Marinate chicken in yogurt and spices for 30 minutes.",
            "Heat oil and add whole spices.",
            "Add onions and cook until golden brown.",
            "Add tomatoes, ginger, and garlic.",
            "Add spices and cook until oil separates.",
            "Add marinated chicken and cook until done.",
            "Garnish with cilantro and serve hot."
        ]
    },
    "Butter Chicken": {
        name: "Butter Chicken",
        description: "Creamy tomato-based curry with tender chicken pieces.",
        ingredients: ["chicken", "tomatoes", "butter", "cream", "cashews", "spices"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Cook the chicken separately first, then add to the gravy!",
        instructions: [
            "Marinate and grill chicken pieces until cooked.",
            "Blend tomatoes with cashews and spices.",
            "Cook the tomato mixture in butter.",
            "Add cream and cook until smooth.",
            "Add grilled chicken pieces.",
            "Simmer for 10 minutes.",
            "Garnish with butter and cream. Serve hot."
        ]
    },
    "Tandoori Chicken": {
        name: "Tandoori Chicken",
        description: "Marinated chicken cooked in tandoor with yogurt and spices.",
        ingredients: ["chicken", "yogurt", "ginger", "garlic", "spices", "lemon"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Marinate overnight and cook at high heat for the authentic char!",
        instructions: [
            "Make cuts on chicken pieces.",
            "Mix yogurt, spices, ginger, and garlic for marinade.",
            "Marinate chicken overnight in refrigerator.",
            "Preheat oven to highest temperature.",
            "Cook chicken for 20-25 minutes, turning halfway.",
            "Brush with oil and cook 5 more minutes.",
            "Serve hot with lemon wedges and onion rings."
        ]
    },
    "Raita": {
        name: "Raita",
        description: "Cooling yogurt side dish with vegetables and spices.",
        ingredients: ["yogurt", "cucumber", "onion", "cumin", "mint", "salt"],
        cookingTime: "10 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Use thick, fresh yogurt and let it chill before serving!",
        instructions: [
            "Whisk yogurt until smooth.",
            "Grate cucumber and squeeze out excess water.",
            "Finely chop onions.",
            "Mix yogurt, cucumber, and onions.",
            "Add roasted cumin powder and salt.",
            "Garnish with fresh mint.",
            "Chill for 30 minutes before serving."
        ]
    },
    "Naan": {
        name: "Naan",
        description: "Soft Indian flatbread baked in tandoor.",
        ingredients: ["flour", "yogurt", "yeast", "butter", "salt", "sugar"],
        cookingTime: "90 minutes",
        servings: "8",
        difficulty: "Medium",
        tip: "Let the dough rise properly for soft, fluffy naan!",
        instructions: [
            "Activate yeast in warm water with sugar.",
            "Mix flour, salt, yogurt, and yeast mixture.",
            "Knead into a soft, smooth dough.",
            "Let rise for 2 hours until doubled.",
            "Divide into balls and roll into oval shapes.",
            "Cook on a hot tawa or grill until bubbles form.",
            "Flip and cook until golden. Brush with butter and serve hot."
        ]
    },
    "Roti": {
        name: "Roti",
        description: "Whole wheat Indian flatbread cooked on tawa.",
        ingredients: ["whole wheat flour", "water", "oil", "salt"],
        cookingTime: "30 minutes",
        servings: "6",
        difficulty: "Easy",
        tip: "Knead the dough well and rest it for soft rotis!",
        instructions: [
            "Mix whole wheat flour with salt.",
            "Add water gradually and knead into soft dough.",
            "Let rest for 30 minutes.",
            "Divide into balls and roll into thin circles.",
            "Cook on hot tawa until bubbles appear.",
            "Flip and cook until both sides have brown spots.",
            "Serve hot with curry or dal."
        ]
    },
    "Idli": {
        name: "Idli",
        description: "Soft steamed rice cakes from South India.",
        ingredients: ["rice", "urad dal", "salt", "water", "mustard seeds", "curry leaves"],
        cookingTime: "12 hours",
        servings: "6",
        difficulty: "Medium",
        tip: "Ferment the batter overnight for fluffy idlis!",
        instructions: [
            "Soak rice and urad dal separately for 6 hours.",
            "Grind both separately into smooth paste.",
            "Mix together and add salt.",
            "Ferment overnight in a warm place.",
            "Grease idli molds with oil.",
            "Steam for 10-12 minutes until cooked.",
            "Serve hot with sambar and chutney."
        ]
    },
    "Dosa": {
        name: "Dosa",
        description: "Crispy South Indian crepe made from fermented rice and lentil batter.",
        ingredients: ["rice", "urad dal", "salt", "water", "oil", "mustard seeds"],
        cookingTime: "12 hours",
        servings: "8",
        difficulty: "Medium",
        tip: "The batter should be thin and well-fermented for crispy dosas!",
        instructions: [
            "Soak rice and urad dal separately overnight.",
            "Grind both into smooth paste.",
            "Mix together and add salt.",
            "Ferment overnight until batter rises.",
            "Heat a non-stick pan and pour ladleful of batter.",
            "Spread in circular motion to make thin crepe.",
            "Drizzle oil and cook until crispy. Serve hot with chutney."
        ]
    },
    "Sambar": {
        name: "Sambar",
        description: "Spicy lentil and vegetable stew from South India.",
        ingredients: ["toor dal", "vegetables", "tamarind", "sambar powder", "onion", "tomatoes"],
        cookingTime: "45 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Add vegetables at different stages - hard ones first, soft ones last!",
        instructions: [
            "Cook toor dal until soft and mash slightly.",
            "Soak tamarind and extract pulp.",
            "Cook hard vegetables first, then soft ones.",
            "Add tamarind pulp and sambar powder.",
            "Add cooked dal and bring to a boil.",
            "Add tempering of mustard seeds and curry leaves.",
            "Serve hot with idli or dosa."
        ]
    },
    "Rasam": {
        name: "Rasam",
        description: "Tangy South Indian soup with tamarind and spices.",
        ingredients: ["tamarind", "tomatoes", "pepper", "cumin", "garlic", "curry leaves"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Don't boil the rasam - just bring it to a gentle simmer!",
        instructions: [
            "Soak tamarind and extract pulp.",
            "Crush tomatoes and add to tamarind water.",
            "Add spices and bring to a gentle simmer.",
            "Don't let it boil vigorously.",
            "Add tempering of mustard seeds and curry leaves.",
            "Garnish with cilantro.",
            "Serve hot as soup or with rice."
        ]
    },
    "Upma": {
        name: "Upma",
        description: "Savory semolina porridge with vegetables and spices.",
        ingredients: ["semolina", "onion", "vegetables", "mustard seeds", "curry leaves", "oil"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Roast the semolina until golden for the best flavor!",
        instructions: [
            "Dry roast semolina until golden and fragrant.",
            "Heat oil and add mustard seeds and curry leaves.",
            "Add onions and cook until soft.",
            "Add vegetables and cook until tender.",
            "Add water and bring to a boil.",
            "Add semolina gradually, stirring continuously.",
            "Cook until water is absorbed. Serve hot."
        ]
    },
    "Poha": {
        name: "Poha",
        description: "Flattened rice dish with onions, peanuts, and spices.",
        ingredients: ["poha", "onion", "peanuts", "potatoes", "turmeric", "mustard seeds"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Rinse poha gently and let it soak just enough to soften!",
        instructions: [
            "Rinse poha gently and drain. Let it soften slightly.",
            "Heat oil and add mustard seeds.",
            "Add peanuts and roast until golden.",
            "Add onions and cook until soft.",
            "Add diced potatoes and cook until tender.",
            "Add turmeric and poha.",
            "Mix gently and cook for 2 minutes. Serve hot."
        ]
    },
    "Dhokla": {
        name: "Dhokla",
        description: "Steamed savory cake from Gujarat made with gram flour.",
        ingredients: ["gram flour", "yogurt", "ginger", "green chilies", "mustard seeds", "curry leaves"],
        cookingTime: "30 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Use eno fruit salt for fluffy, spongy dhoklas!",
        instructions: [
            "Mix gram flour with yogurt and water.",
            "Add ginger-chili paste and salt.",
            "Let rest for 15 minutes.",
            "Add eno fruit salt and mix quickly.",
            "Pour into greased steamer plates.",
            "Steam for 15-20 minutes until cooked.",
            "Add tempering of mustard seeds and curry leaves. Serve."
        ]
    },
    "Kadhi": {
        name: "Kadhi",
        description: "Yogurt-based curry with gram flour and spices.",
        ingredients: ["yogurt", "gram flour", "onion", "ginger", "garlic", "spices"],
        cookingTime: "30 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Whisk yogurt and gram flour well to avoid lumps!",
        instructions: [
            "Whisk yogurt with gram flour until smooth.",
            "Add water and mix well.",
            "Heat oil and add whole spices.",
            "Add onions and cook until golden.",
            "Add yogurt mixture and bring to a boil.",
            "Simmer for 15 minutes, stirring occasionally.",
            "Add tempering and serve hot with rice."
        ]
    },
    "Rajma Chawal": {
        name: "Rajma Chawal",
        description: "Kidney bean curry served with steamed rice - a North Indian favorite.",
        ingredients: ["kidney beans", "rice", "onion", "tomatoes", "ginger", "spices"],
        cookingTime: "90 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Serve hot with a squeeze of lemon and onion rings!",
        instructions: [
            "Soak kidney beans overnight and pressure cook.",
            "Cook rice separately until fluffy.",
            "Make curry with onions, tomatoes, and spices.",
            "Add cooked beans and simmer for 30 minutes.",
            "Season with salt and adjust spices.",
            "Serve hot rajma over steamed rice.",
            "Garnish with onions and lemon. Enjoy!"
        ]
    },
    "Chole Bhature": {
        name: "Chole Bhature",
        description: "Spicy chickpea curry with deep-fried puffy bread.",
        ingredients: ["chickpeas", "flour", "yogurt", "onion", "tomatoes", "spices"],
        cookingTime: "90 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Make sure the oil is hot enough for bhature to puff up!",
        instructions: [
            "Soak chickpeas overnight and cook until soft.",
            "Make spicy curry with tomatoes and spices.",
            "Mix flour, yogurt, and salt for bhature dough.",
            "Knead until smooth and let rest.",
            "Roll into circles and deep fry until puffed.",
            "Serve hot chole with crispy bhature.",
            "Garnish with onions and enjoy!"
        ]
    },
    "Pav Bhaji": {
        name: "Pav Bhaji",
        description: "Spicy vegetable curry served with buttered bread rolls.",
        ingredients: ["vegetables", "butter", "pav", "onion", "tomatoes", "spices"],
        cookingTime: "40 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Mash the vegetables well for the authentic bhaji texture!",
        instructions: [
            "Boil mixed vegetables until soft.",
            "Mash vegetables coarsely.",
            "Heat butter and add onions.",
            "Add tomatoes and spices.",
            "Add mashed vegetables and cook.",
            "Toast pav with butter until golden.",
            "Serve hot bhaji with buttered pav and onions."
        ]
    },
    "Vada Pav": {
        name: "Vada Pav",
        description: "Mumbai street food - spicy potato fritter in a bun.",
        ingredients: ["potatoes", "flour", "bread", "chilies", "garlic", "spices"],
        cookingTime: "45 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Make sure the vada is crispy on the outside and soft inside!",
        instructions: [
            "Boil and mash potatoes with spices.",
            "Add chilies, garlic, and cilantro.",
            "Make batter with flour and spices.",
            "Form potato mixture into balls.",
            "Dip in batter and deep fry until golden.",
            "Toast pav with butter.",
            "Serve vada in pav with chutneys and chilies."
        ]
    },
    "Doro Wat": {
        name: "Doro Wat",
        description: "Spicy Ethiopian chicken stew with berbere spice.",
        ingredients: ["chicken", "onion", "berbere", "eggs", "butter", "ginger"],
        cookingTime: "90 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Slow-cook the onions until caramelized for the base!",
        instructions: [
            "Slowly cook onions until caramelized and dark.",
            "Add berbere spice and cook until fragrant.",
            "Add ginger and garlic.",
            "Add chicken pieces and cook until done.",
            "Add hard-boiled eggs.",
            "Simmer for 30 minutes until thick.",
            "Serve hot with injera bread."
        ]
    },
    "Jerk Chicken": {
        name: "Jerk Chicken",
        description: "Spicy Jamaican chicken with allspice and scotch bonnet peppers.",
        ingredients: ["chicken", "allspice", "scotch bonnet", "thyme", "garlic", "lime"],
        cookingTime: "60 minutes",
        servings: "4",
        difficulty: "Medium",
        tip: "Marinate overnight and grill slowly for authentic jerk flavor!",
        instructions: [
            "Blend allspice, scotch bonnet, thyme, and garlic.",
            "Marinate chicken overnight in the jerk marinade.",
            "Grill chicken slowly over low heat.",
            "Turn frequently to prevent burning.",
            "Cook until chicken is done and charred.",
            "Baste with marinade while cooking.",
            "Serve hot with rice and beans."
        ]
    },
    "Jollof Rice": {
        name: "Jollof Rice",
        description: "West African rice dish with tomatoes and spices.",
        ingredients: ["rice", "tomatoes", "onion", "peppers", "chicken", "spices"],
        cookingTime: "50 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Cook the rice in the tomato base for maximum flavor absorption!",
        instructions: [
            "Blend tomatoes, peppers, and onions.",
            "Cook chicken and set aside.",
            "Cook the tomato base until thickened.",
            "Add rice and stock.",
            "Cook until rice is tender and liquid absorbed.",
            "Add chicken back and mix gently.",
            "Serve hot with fried plantains."
        ]
    },
    "Besan Ladoo": {
        name: "Besan Ladoo",
        description: "Sweet Indian dessert balls made with gram flour, ghee, and milk.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "cardamom", "nuts"],
        cookingTime: "45 minutes",
        servings: "12",
        difficulty: "Medium",
        tip: "Roast the besan on low heat until golden and aromatic for the best flavor!",
        instructions: [
            "Heat ghee in a heavy-bottomed pan over low heat.",
            "Add gram flour and roast, stirring continuously, until golden brown and aromatic (15-20 minutes).",
            "Remove from heat and let cool slightly.",
            "Add sugar and cardamom powder, mix well.",
            "Add warm milk gradually while mixing to form a dough-like consistency.",
            "Add chopped nuts and mix well.",
            "While still warm, shape into small round ladoos with your hands.",
            "Let cool completely and store in an airtight container."
        ]
    },
    "Besan Halwa": {
        name: "Besan Halwa",
        description: "Rich and creamy Indian dessert made with gram flour and milk.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "saffron", "cardamom"],
        cookingTime: "30 minutes",
        servings: "6",
        difficulty: "Medium",
        tip: "Stir continuously while cooking to avoid lumps and achieve smooth texture!",
        instructions: [
            "Soak saffron in warm milk and set aside.",
            "Heat ghee in a heavy-bottomed pan over medium heat.",
            "Add gram flour and roast, stirring continuously, until golden and aromatic (10-12 minutes).",
            "Add the saffron milk gradually while stirring continuously.",
            "Add regular milk gradually, stirring to avoid lumps.",
            "Cook until the mixture thickens and starts to leave the sides of the pan.",
            "Add sugar and cardamom powder, mix well.",
            "Continue cooking until the halwa reaches a thick, pudding-like consistency.",
            "Serve hot or warm, garnished with nuts."
        ]
    },
    "Besan Burfi": {
        name: "Besan Burfi",
        description: "Fudge-like Indian sweet made with gram flour, milk, and sugar.",
        ingredients: ["gram flour", "milk", "ghee", "sugar", "cardamom"],
        cookingTime: "40 minutes",
        servings: "20",
        difficulty: "Medium",
        tip: "Cook until the mixture leaves the sides of the pan for perfect consistency!",
        instructions: [
            "Heat ghee in a heavy-bottomed pan over low heat.",
            "Add gram flour and roast, stirring continuously, until golden brown (12-15 minutes).",
            "Add milk gradually while stirring continuously to avoid lumps.",
            "Cook until the mixture thickens and starts to leave the sides of the pan.",
            "Add sugar and cardamom powder, mix well.",
            "Continue cooking and stirring until the mixture forms a thick paste.",
            "Pour into a greased tray and spread evenly.",
            "Let cool for 10-15 minutes, then cut into squares.",
            "Let cool completely before removing from tray."
        ]
    },
    "Besan Chilla": {
        name: "Besan Chilla",
        description: "Savory Indian pancakes made with gram flour batter and milk.",
        ingredients: ["gram flour", "milk", "onion", "green chilies", "spices", "oil"],
        cookingTime: "20 minutes",
        servings: "4",
        difficulty: "Easy",
        tip: "Make a thin, smooth batter for crispy and evenly cooked chillas!",
        instructions: [
            "Mix gram flour with milk in a bowl to make a smooth, thin batter.",
            "Add finely chopped onions, green chilies, and spices (turmeric, red chili powder, salt).",
            "Mix well and let the batter rest for 10 minutes.",
            "Heat oil in a non-stick pan over medium heat.",
            "Pour a ladleful of batter and spread it thinly in a circular motion.",
            "Drizzle a little oil around the edges.",
            "Cook until the bottom is golden brown, then flip.",
            "Cook the other side until golden brown.",
            "Serve hot with chutney or pickle."
        ]
    }
};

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
    potSmall: '<span class="material-icons">restaurant</span>',
    tv: '<span class="material-icons">tv</span>',
    film: '<span class="material-icons">movie</span>',
    star: '<span class="material-icons">star</span>'
};

// Get recipe name from URL parameters
function getRecipeFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return {
        name: urlParams.get('name')
    };
}


// Function to generate external recipe search URLs
function getRecipeSearchUrls(recipeName) {
    const encodedName = encodeURIComponent(recipeName + " recipe");
    return {
        google: `https://www.google.com/search?q=${encodedName}`,
        allrecipes: `https://www.allrecipes.com/search/results/?search=${encodedName}`,
        foodNetwork: `https://www.foodnetwork.com/search/${encodedName}-`,
        bbcGoodFood: `https://www.bbcgoodfood.com/search/recipes?query=${encodedName}`,
        tasty: `https://tasty.co/search?q=${encodedName}`
    };
}

// Display recipe details
function displayRecipe() {
    const { name: recipeName } = getRecipeFromURL();
    
    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
    }
    
    if (!recipeName || !recipeDatabase[recipeName]) {
        // Recipe not found - show external search options
        const searchUrls = getRecipeSearchUrls(recipeName);
        
        document.body.innerHTML = `
            <div class="container">
                <header class="not-found-header">
                    <a href="index.html" class="back-link">← Go back to recipes</a>
                    <div class="not-found-icon">${icons.pot}</div>
                    <h1 class="not-found-title">Recipe Not Found</h1>
                    <p class="subtitle not-found-message">We don't have the full recipe for "${recipeName}" in our database yet.</p>
                </header>
                <div class="recipe-detail-card not-found-card">
                    <div class="search-section-header">
                        <h2 class="search-title">Search for this recipe on popular recipe websites:</h2>
                        <p class="search-subtitle">Click any button below to find this recipe on popular cooking websites</p>
                    </div>
                    <div class="external-search-buttons">
                        <a href="${searchUrls.google}" target="_blank" class="external-search-btn google-btn">
                            <span class="btn-icon">${icons.search}</span>
                            <span class="btn-text">Search on Google</span>
                            <span class="btn-arrow">→</span>
                        </a>
                        <a href="${searchUrls.allrecipes}" target="_blank" class="external-search-btn allrecipes-btn">
                            <span class="btn-icon">${icons.potSmall}</span>
                            <span class="btn-text">Search on AllRecipes</span>
                            <span class="btn-arrow">→</span>
                        </a>
                        <a href="${searchUrls.foodNetwork}" target="_blank" class="external-search-btn foodnetwork-btn">
                            <span class="btn-icon">${icons.tv}</span>
                            <span class="btn-text">Search on Food Network</span>
                            <span class="btn-arrow">→</span>
                        </a>
                        <a href="${searchUrls.bbcGoodFood}" target="_blank" class="external-search-btn bbc-btn">
                            <span class="btn-icon">${icons.potSmall}</span>
                            <span class="btn-text">Search on BBC Good Food</span>
                            <span class="btn-arrow">→</span>
                        </a>
                        <a href="${searchUrls.tasty}" target="_blank" class="external-search-btn tasty-btn">
                            <span class="btn-icon">${icons.film}</span>
                            <span class="btn-text">Search on Tasty</span>
                            <span class="btn-arrow">→</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    const recipe = recipeDatabase[recipeName];
    
    // Update page title and header
    document.title = `${recipe.name} - Recipe Recommender Bot`;
    document.getElementById('recipe-title').textContent = recipe.name;
    document.getElementById('recipe-description').textContent = recipe.description;
    
    // Update recipe info (translate labels if needed)
    const timeLabel = document.querySelector('.info-label');
    document.getElementById('cooking-time').textContent = recipe.cookingTime;
    document.getElementById('servings').textContent = recipe.servings;
    document.getElementById('difficulty').textContent = recipe.difficulty;
    document.getElementById('recipe-tip').textContent = recipe.tip;
    
    // Display ingredients
    const ingredientsList = document.getElementById('ingredients-list');
    ingredientsList.innerHTML = recipe.ingredients.map(ing => 
        `<li class="ingredient-detail-item">${ing}</li>`
    ).join('');
    
    // Display instructions
    const instructionsList = document.getElementById('instructions-list');
    instructionsList.innerHTML = recipe.instructions.map((step, index) => 
        `<li class="instruction-step">${step}</li>`
    ).join('');
}

// Load recipe when page loads
document.addEventListener('DOMContentLoaded', displayRecipe);

