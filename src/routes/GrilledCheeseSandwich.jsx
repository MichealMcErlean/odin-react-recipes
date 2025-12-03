import Recipe from "../components/Recipe"

export default function GrilledCheeseSandwich() {
  
  return (
    <Recipe recipe = {{
      title: 'Grilled Cheese Sandwich',
      image: '/grilled-cheese-sandwich.jpg',
      sourceText: 'allrecipes.com',
      source: 'https://www.allrecipes.com/recipe/23891/grilled-cheese-sandwich/',
      blurb: 'Everyone needs to know how to make a classic grilled cheese sandwich. Whether you\'re a beginner cook or an old pro, you\'ll come back to this top-rated grilled cheese recipe again and again.',
      params: [
        ['Prep Time', '5 mins'],
        ['Cook Time', '10 mins'],
        ['Total Time', '15 mins'],
        ['Servings', '2']
      ],
      ingredients: [
        {
          subtitle: '',
          ingredient: [
            '4 slices white bread',
            '3 tablespoons butter, divided',
            '2 slices Cheddar cheese'
          ]
        }
      ],
      steps: [
        'Gather all ingredients.',
        'Preheat a nonstick skillet over medium heat. Generously butter one side of a slice of bread.',
        'Place bread butter-side down in the hot skillet; add 1 slice of cheese.',
        'Butter a second slice of bread on one side and place butter-side up on top of cheese.',
        'Cook until lightly browned on one side; flip over and continue cooking until cheese is melted.',
        'Repeat with remaining 2 slices of bread, butter, and slice of cheese. Serve and enjoy!'
      ]
    }} 
    />
  )
}