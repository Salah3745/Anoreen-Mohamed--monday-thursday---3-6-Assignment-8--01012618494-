const recipes = [
  {
    id: 1,
    name: "Caprese Sandwich",
    desc: "Fresh Italian sandwich with mozzarella, tomato, and basil.",
    tags: ["Easy", "Italian"],
    image: "images/Caprese Sandwich.png",
    ingredients: ["Ciabatta bread", "Mozzarella", "Tomato", "Fresh basil", "Olive oil", "Salt", "Pepper"],
    instructions: [
      "Slice the ciabatta.",
      "Layer mozzarella and tomatoes.",
      "Add basil, olive oil, salt, and pepper.",
      "Close and cut the sandwich."
    ],
    nutrition: { calories: "430 kcal", protein: "12g", carbs: "33g", fat: "20g", fiber: "3g", sodium: "620mg" },
    tips: ["Use high-quality mozzarella."]
  },

  {
    id: 2,
    name: "Margherita Pizza",
    desc: "Classic Italian pizza with fresh mozzarella and basil",
    tags: [" Intermediate", "Italian "],
    image: "images/Margherita Pizza.jpeg",
    ingredients: [
      "300g pizza dough", "200g crushed tomatoes", "250g fresh mozzarella",
      "Fresh basil leaves", "2 tablespoons olive oil", "2 cloves garlic, minced",
      "Salt and pepper to taste", "Parmesan cheese for topping"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature.",
      "Mix tomatoes with oil, garlic, salt, pepper.",
      "Roll dough on floured surface.",
      "Spread sauce, add mozzarella, drizzle oil."
    ],
    nutrition: { calories: "3 kcal", protein: "24g", carbs: "68g", fat: "22g", fiber: "4g", sodium: "780mg" },
    tips: ["Toast the wrap lightly in a pan."]
  },

  {
    id: 3,
    name: "Mediterranean Quinoa Bowl",
    desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    tags: ["Easy", "Mediterranean"],
    image: "images/Mediterranean Quinoa Bowl.png",
    ingredients: [" 1 cup quinoa", "Cherry tomatoes, halved", "Cucumber, diced", "Red onion, sliced", " Kalamata olives", "Feta cheese, crumbled","Fresh parsley"," Tahini dressing"],
    instructions: ["Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.", "While quinoa cooks, prepare all vegetables and set aside.", "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.","Fluff cooked quinoa with a fork and let cool slightly.","Arrange quinoa in bowls.Top with tomatoes, cucumber, onion, and olives."],
    nutrition: { calories: "480 kcal", protein: "18g", carbs: "58g", fat: "20g", fiber: "10g", sodium: "540mg" },
    tips: ["Rinse quinoa well to remove bitter coating","Let quinoa cool before adding fresh ingredients","Make extra tahini dressing - it keeps well in the fridge","Add grilled chicken or chickpeas for extra protein"]
  },

  {
    id: 4,
    name: "Honey Garlic Salmon",
    desc: "Pan-seared salmon with a sweet and savory glaze",
    tags: ["Easy", "Seafood"],
    image: "images/Honey Garlic Salmon.png",
    ingredients: ["2 salmon fillets (6oz each)", "3 tablespoons honey", "2 tablespoons soy sauce", "4 cloves garlic, minced", " 1 tablespoon olive oil", " 1 teaspoon fresh ginger, grated", "Sesame seeds for garnish","Green onions, sliced"],
    instructions: ["Pat salmon fillets dry with paper towels. Season with salt and pepper.", "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.", "Heat olive oil in a large skillet over medium-high heat.","Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.","Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes."],
    nutrition: { calories: "380 kcal", protein: "35g", carbs: "28g", fat: "14g", fiber: "0g", sodium: "720mg" },
    tips: ["Don't overcook salmon - it should be slightly pink in the center","Use wild-caught salmon for best flavor and nutrition","Let the sauce caramelize slightly for deeper flavor","Pair with steamed broccoli or asparagus for a complete meal"]
  },

  {
    id: 5,
    name: "Pad Thai",
    desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
    tags: ["Intermediate", "Asian"],
    image: "images/images/Pad Thai.jpeg",
    ingredients: ["Pasta", "Butter", "Cream", "Parmesan", "Garlic"],
    instructions: ["Cook pasta.", "Heat butter + cream.", "Add Parmesan.", "Mix."],
    nutrition: { calories: "700 kcal", protein: "20g", carbs: "60g", fat: "42g", fiber: "2g", sodium: "580mg" },
    tips: ["Don't let the sauce boil."]
  },

  {
    id: 6,
    name: "Greek Moussaka",
    desc: "Traditional layered eggplant casserole with lamb",
    tags: ["Intermediate", "Mediterranean"],
    image: "images/Greek Moussaka.png",
    ingredients: ["200g rice noodles", "200g shrimp, peeled", "2 eggs", "3 tablespoons tamarind paste", "2 tablespoons fish sauce","1 tablespoon palm sugar","Bean sprouts","Crushed peanuts","Lime wedges and cilantro"],
    instructions: ["Soak rice noodles in warm water for 30 minutes. Drain and set aside.", "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.", "Heat wok over high heat. Scramble eggs and set aside.","Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.","Add scrambled eggs and bean sprouts. Toss everything together."],
    nutrition: { calories: "540 kcal", protein: "32g", carbs: "62g", fat: "16g", fiber: "4g", sodium: "1120mg" },
    tips: ["Don't oversoak noodles or they'll be mushy","Cook on high heat for authentic wok flavor","Balance sweet, sour, and salty flavors","Prepare all ingredients before starting to cook"]
  },

  {
    id: 7,
    name: "Creamy Spaghetti Carbonara",
    desc: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    tags: ["Easy", "Italian"],
    image: "images/Creamy Spaghetti Carbonara.png",
    ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", " 4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper","Salt for pasta water"],
    instructions: ["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.", "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.", "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.","Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.","Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.","Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"],
    nutrition: { calories: "310 kcal", protein: "18g", carbs: "6g", fat: "22g", fiber: "2g", sodium: "430mg" },
    tips: ["Cook on low heat."]
  },

  {
    id: 8,
    name: "Honey Garlic Chicken",
    desc: "Sweet and savory glazed chicken.",
    tags: ["Asian", "Quick"],
    image: "images/Honey Garlic Chicken.png",
    ingredients: ["Chicken", "Honey", "Soy sauce", "Garlic"],
    instructions: ["Sear.", "Add sauce.", "Simmer."],
    nutrition: { calories: "480 kcal", protein: "34g", carbs: "28g", fat: "22g", fiber: "1g", sodium: "850mg" },
    tips: ["Add chili flakes."]
  },

  {
    id: 9,
    name: "Classic Beef Burger",
    desc: "Juicy homemade burger with all the fixings",
    tags: ["Easy", "American"],
    image: "images/burger.png",
    ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", " Lettuce leaves", "Tomato slices", "Red onion, sliced","Pickles","Burger sauce or condiments"],
    instructions: ["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center", "Season patties generously with salt and pepper on both sides.", "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.","Add cheese slices in the last minute of cooking and cover to melt.","Toast burger buns lightly on the grill or in a pan."],
    nutrition: { calories: "650 kcal", protein: "38g", carbs: "42g", fat: "35g", fiber: "2g", sodium: "920mg" },
    tips: ["Don't press down on burgers while cooking - keeps them juicy","Make indent in center to prevent burger from puffing up","Let patties rest for 2-3 minutes before serving","Toast buns for better texture and flavor"]
  },

  {
    id: 10,
    name: "Vegetable Curry",
    desc: "Crispy pizza with BBQ chicken topping.",
    tags: ["easy", "Asian"],
    image: "images/Vegetable Curry.png",
    ingredients: ["2 potatoes, cubed", " 1 cauliflower, florets", "2 carrots, sliced", "1 can chickpeas", "400ml coconut milk"," 3 tablespoons curry powder","1 onion, diced","3 cloves garlic, minced"," Fresh spinach"],
    instructions: ["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.", "Add potatoes and carrots, cook for 5 minutes.", "Pour in coconut milk and 1 cup water. Bring to simmer.","Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.","Stir in fresh spinach and cook until wilted."],
    nutrition: { calories: "380 kcal", protein: "14g", carbs: "48g", fat: "16g", fiber: "12g", sodium: "480mg" },
    tips: ["Add vegetables in order of cooking time needed","Adjust curry powder amount to taste","Use full-fat coconut milk for creamier curry","Add protein like tofu or paneer if desired"]
  },

  // ====== 11–21 ======

  { id: 11, name: "BBQ Pulled Pork", desc: "Slow-cooked tender pork in smoky barbecue sauce", tags:["Easy","American"], image:"images/BBQ Pulled Pork.png",
    ingredients:["1kg pork shoulder","1 cup BBQ sauce","1/2 cup apple cider vinegar","2 tablespoons brown sugar","1 tablespoon paprika"," 1 tablespoon garlic powder","Burger buns","Coleslaw for serving"], instructions:["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.","Place pork in slow cooker with apple cider vinegar and 1/2 cup water.","Cook on low for 8 hours or high for 4 hours until meat is very tender.","Remove pork and shred with two forks. Discard excess fat.","Return shredded pork to slow cooker, mix with BBQ sauce"],
    nutrition:{calories:"620 kcal",protein:"48g",carbs:"52g",fat:"22g",fiber:"3g",sodium:"1180mg"}, tips:["Use lime."] },

  { id: 12, name: "Caesar Salad", desc: "Classic salad with crispy romaine and creamy dressing", tags:["Easy","Mediterranean"], image:"images/Caesar Salad.png",
    ingredients:["Salmon","Soy sauce","Honey"], instructions:["Mix sauce.","Bake.","Glaze."],
    nutrition:{calories:"600 kcal",protein:"40g",carbs:"20g",fat:"32g",fiber:"0g",sodium:"920mg"}, tips:["Don't overbake."] },

  { id: 13, name: "Beef Stir Fry", desc: "Crispy beef with veggies.", tags:["Asian"], image:"images/Shrimp Scampi.png",
    ingredients:["Beef","Veggies","Soy sauce"], instructions:["Stir fry beef.","Add veggies.","Add sauce."],
    nutrition:{calories:"510 kcal",protein:"36g",carbs:"25g",fat:"26g",fiber:"3g",sodium:"890mg"}, tips:["High heat only."] },

  { id: 14, name: "Avocado Toast", desc: "Trendy creamy avo toast.", tags:["Breakfast"], image:"images/Beef Tacos.png",
    ingredients:["Bread","Avocado","Lemon"], instructions:["Toast bread.","Mash avo.","Serve."],
    nutrition:{calories:"310 kcal",protein:"6g",carbs:"28g",fat:"18g",fiber:"5g",sodium:"360mg"}, tips:["Add chili flakes."] },

  { id: 15, name: "Chicken Tikka Masala", desc: "Rich and creamy Indian curry with tender chicken pieces", tags:["Indian"], image:"images/Chicken Tikka Masala.png",
    ingredients:["600g chicken breast, cubed","1 cup plain yogurt"," 2 tablespoons tikka masala paste","400ml coconut cream","1 onion, diced","4 cloves garlic, minced","2 tablespoons ginger, grated","400g canned tomatoes","Fresh cilantro for garnish"], instructions:["Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.","Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.","In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.","Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.","Stir in coconut cream and remaining yogurt. Add chicken back to the pan."],
    nutrition:{calories:"450 kcal",protein:"24g",carbs:"24g",fat:"22g",fiber:"4g",sodium:"760mg"}, tips:["Marinate chicken overnight for deeper flavor","Use full-fat coconut cream for richest sauce","Adjust spice level by varying the tikka paste amount","Serve with naan bread and basmati rice"] },

  { id: 16, name: "Creamy Tomato Soup", desc: "Smooth rich soup.", tags:["Soup"], image:"images/Tomato Soup.png",
    ingredients:["Tomato","Cream","Garlic"], instructions:["Cook tomatoes.","Blend.","Simmer."],
    nutrition:{calories:"260 kcal",protein:"5g",carbs:"22g",fat:"16g",fiber:"3g",sodium:"540mg"}, tips:["Serve with toast."] },

  { id: 17, name: "Garlic Butter Shrimp", desc: "Juicy buttery shrimp.", tags:["Seafood"], image:"images/Shrimp.png",
    ingredients:["Shrimp","Butter","Garlic"], instructions:["Melt butter.","Add shrimp.","Cook."],
    nutrition:{calories:"420 kcal",protein:"30g",carbs:"3g",fat:"32g",fiber:"0g",sodium:"720mg"}, tips:["Don't overcook."] },

  { id: 18, name: "Chicken Noodles", desc: "Asian noodles with chicken.", tags:["Asian"], image:"images/Noodles.png",
    ingredients:["Noodles","Chicken","Soy sauce"], instructions:["Boil noodles.","Stir fry chicken.","Mix."],
    nutrition:{calories:"540 kcal",protein:"28g",carbs:"60g",fat:"20g",fiber:"3g",sodium:"890mg"}, tips:["Use sesame oil."] },

  { id: 19, name: "Veggie Burger", desc: "Healthy veggie patty.", tags:["Vegetarian"], image:"images/Veggie Burger.png",
    ingredients:["Patty","Lettuce","Tomato"], instructions:["Cook patty.","Assemble."],
    nutrition:{calories:"430 kcal",protein:"18g",carbs:"50g",fat:"14g",fiber:"6g",sodium:"540mg"}, tips:["Toast bun."] },

  { id: 20, name: "Pad Thai", desc: "Classic dinner plate.", tags:["Dinner"], image:"images/Steak.png",
    ingredients:["Steak","Potatoes","Butter"], instructions:["Cook steak.","Air fry potatoes.","Serve."],
    nutrition:{calories:"820 kcal",protein:"48g",carbs:"38g",fat:"52g",fiber:"3g",sodium:"830mg"}, tips:["Rest the steak."] },

  { id: 21, name: "Chicken Parmesan", desc: "Crispy chicken with marinara.", tags:["Italian"], image:"images/Chicken Parm.png",
    ingredients:["Chicken","Marinara","Cheese"], instructions:["Bread chicken.","Fry.","Bake with cheese."],
    nutrition:{calories:"720 kcal",protein:"40g",carbs:"48g",fat:"38g",fiber:"3g",sodium:"980mg"}, tips:["Use mozzarella + parmesan mix."] }
];

// export default recipes;
