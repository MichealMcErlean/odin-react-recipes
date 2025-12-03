import { useState } from 'react'
import './App.css'
import {Link, Outlet} from 'react-router';

function App() {
  
  return (
    <div id="recipeFrame">
      <div id="sidebar">
        <Link to='/recipe-honey-mustard-chicken'>Greek Honey Mustard Chicken With Potatoes</Link>
        <Link to='/recipe-grilled-cheese-sandwich'>Grilled Cheese Sandwich</Link>
        <Link to='recipe-dr-pepper-cake'>Dr Pepper Sheet Cake</Link>
      </div>
      <div id="recipe">
        <Outlet />
      </div>
      <div id="footer">
        Recipes from <a href="https://www.allrecipes.com/">AllRecipes.com</a>. All other content &copy; Micheal McErlean 2025.
      </div>
    </div>
  )
}

export default App
