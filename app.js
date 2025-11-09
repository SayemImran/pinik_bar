let group = [];

//  Default Drinks Load
window.onload = () => {
    fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=a')
        .then(res => res.json())
        .then(data => displayDrinks(data.drinks.slice(0, 12)));
};



// function to handle the search item
const handleSearch = () => {
    const input = document.getElementById('search-input').value.trim();
    if (input == "") {
        alert("Please enter a drink name!");
        return;
    }
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${input}`)
        .then(res => res.json())
        .then(data => {
            if (data.drinks) {
                displayDrinks(data.drinks);
            }
            else {
                document.getElementById('drink-container').innerHTML = "<h3>Not Found ❌</h3>";
            }
        });
};



// function to handle Display Drink Cards
const displayDrinks = (drinks) => {
    const container = document.getElementById('drink-container');
    container.innerHTML = "";
    drinks.forEach(drink => {
        const div = document.createElement('div');
        div.classList.add('card', 'bg-secondary', 'text-white');
        div.style.width = '16rem';
        div.innerHTML = `
      <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
      <div class="card-body">
        <h5 class="card-title">${drink.strDrink}</h5>
        <p class="card-text"><b>Category:</b> ${drink.strCategory}</p>
        <p class="card-text"><b>Instructions:</b> ${drink.strInstructions.slice(0,15)}</p>
        <button class="btn btn-success btn-sm" onclick="handleaddToGroup('${drink.strDrink}')">Add to Group</button>
        <button class="btn btn-light btn-sm" onclick="showDetails(${drink.idDrink})">Details</button>
      </div>
    `;
        container.appendChild(div);
    });
};



//function to handle Add to Group (Max 7)
const handleaddToGroup = (name) => {
    if (group.includes(name)){
        return alert("Already added!");
    }
    if (group.length >= 7){ 
        return alert("You can add a maximum of 7 drinks!");
    }
    group.push(name);
    handleCartGroupUpdate();
};

const handleCartGroupUpdate = () => {
    const groupList = document.getElementById('group-list');
    const count = document.getElementById('count');
    groupList.innerHTML = "";
    group.forEach((drink,index)=> {
        const p = document.createElement('p');
        p.textContent = `${index+1} - ${drink}`;
        groupList.appendChild(p);
    });
    count.textContent = group.length;
};



// function to handle Show Details with Bootstrap Modal
const showDetails = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
      const drnks = data.drinks[0];
      console.log(drnks); // test check if working or not

      const instructions = drnks.strInstructions ? drnks.strInstructions : "Instructions not availabe";
      document.getElementById("drinkModalLabel").innerText = drnks.strDrink;
      const div = document.createElement("div");
      div.classList.add("modalDesc");
      const modalBody = document.getElementById("modal-body");
      modalBody.innerHTML = `
        <div class="text-center mb-3">
          <img src="${drnks.strDrinkThumb}" class="img-fluid rounded" style="max-width:300px;">
        </div>
      `;
      div.innerHTML=`
        <p><b>Category:</b> ${drnks.strCategory || "N/A"}</p>
        <p><b>Glass:</b> ${drnks.strGlass || "N/A"}</p>
        <p><b>Alcoholic:</b> ${drnks.strAlcoholic || "N/A"}</p>
        <p><b>Instructions:</b> ${instructions}</p>
        <p><b>Ingrediaent:</b> ${drnks.strIngredient1}</p>
      `;
      modalBody.appendChild(div);
      const modal = new bootstrap.Modal(document.getElementById("drinkModal"));
      modal.show();
    })
};
