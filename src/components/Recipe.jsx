import styles from './Recipe.module.css';

export default function Recipe({recipe}) {

  const params = () => {
    let resultParams = [];
    let params = recipe.params;
    params.forEach(pair => {
      let dt = <dt 
                key={pair[0]}
                className={styles.dt}
                >
                  {pair[0]}
                </dt>;
      resultParams.push(dt);
      let dd = <dd 
                key={pair[1]}
                >
                  {pair[1]}
                </dd>;
      resultParams.push(dd);
    });
    return resultParams;
  }

  // function prepIngredients() {
  //   let list = params.ingredients;
  //   let ingredients = [];
  //   list.forEach(section => {
  //     let start = <ul>;
  //     ingredients.push(start);
  //     if (section.subtitle != '') {
  //       let subtitle = <h3>{section.subtitle}</h3>;
  //       ingredients.push(subtitle);
  //     }
  //     section.ingredient.forEach(ing => {
  //       let ingred = <li>{ing}</li>;
  //       ingredients.push(ingred);
  //     })
  //     let end = </ul>;
  //     ingredients.push(end)
  //   })
  //   return ingredients;
  // }

  function prepIngredients() {
    let sections = recipe.ingredients;

    return (
      <div>
      {sections.map((section, sectionIndex) => 
        (
          <div key={sectionIndex}>
            {section.subtitle != '' && (
              <h3>{section.subtitle}</h3>
            )}
            <ul className={styles.ul}>
              {section.ingredient.map((ing, ingIndex) => (
                <li key={ingIndex} className={styles.li}>{ing}</li>
              ))}
            </ul>
          </div>
        )
      )}
      </div>
    )
  }

  function prepSteps() {
    let steps = recipe.steps;

    return (
      <div id="steps">
        <ol className={styles.ol}>
        {
          steps.map((step, index) => (
            <li key={index} className={styles.li}>{step}</li>
          ))
        }
        </ol>
      </div>
    )
  }

  return (
    <div className={styles.recipeFrame}>
      <h1 
        className={styles.header1}
      >
        {recipe.title}
      </h1>
      <img 
        src={recipe.image} 
        alt={recipe.title} 
        className={styles.image}
      />

      <p>
        From&nbsp; 
        <a 
          href={recipe.source}
        >
          {recipe.sourceText}
        </a>
      </p>
      <p className={styles.p}>
        {recipe.blurb}
      </p>
      <dl 
        id="params" 
        className={styles.params}
      >
        {params()}
      </dl>
      <h2>Ingredients</h2>
      {prepIngredients()}
      <h2>Steps</h2>
      {prepSteps()}
    </div>

  )
}