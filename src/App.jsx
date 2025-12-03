import { useState } from 'react'
import './App.css'
import {Link, Outlet} from 'react-router';

function App() {
  
  return (
    <div id="recipeFrame">
      <div id="sidebar">
        <ul>
          <li>
            <Link to='/recipe-honey-mustard-chicken'>Greek Honey Mustard Chicken With Potatoes</Link>
          </li>
          <li>
            <Link to='/recipe-grilled-cheese-sandwich'>Grilled Cheese Sandwich</Link>
          </li>
          <li>
            <Link to='recipe-dr-pepper-cake'>Dr Pepper Sheet Cake</Link>
          </li>
        </ul>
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
