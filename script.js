let cartCount = 0;

window.onload = function () {
    fetchDrinks("a"); 
};

function fetchDrinks(query) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${query}`)
        .then(res => res.json())
        .then(data => {
            if (data.drinks) {
                displayDrinks(data.drinks);
            }
        });
}

function searchDrink() {
    let value = document.getElementById("searchInput").value;
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${value}`)
        .then(res => res.json())
        .then(data => {
            if (data.drinks === null) {
                document.getElementById("drinkContainer").innerHTML =
                    "<h3>❌ No Drink Found</h3>";
            } else {
                displayDrinks(data.drinks);
            }
        });
}

function displayDrinks(drinks) {
    let container = document.getElementById("drinkContainer");
    container.innerHTML = "";

    drinks.forEach(drink => {
        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${drink.strDrinkThumb}">
            <h3>${drink.strDrink}</h3>
            <p><b>Category:</b> ${drink.strCategory}</p>
            <p><b>Instructions:</b> ${drink.strInstructions.substring(0,15)}...</p>
            <button onclick="addToCart('${drink.strDrink}','${drink.strDrinkThumb}')">Add to Cart</button>
            <button onclick="showDetails('${drink.idDrink}')">Details</button>
        `;

        container.appendChild(card);
    });
}

function addToCart(name, img) {
    if (cartCount >= 7) {
        alert("🚫 Cannot add more than 7 drinks!");
        return;
    }

    cartCount++;
    document.getElementById("count").innerText = cartCount;

    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${cartCount}</td>
        <td>${name}</td>
        <td><img src="${img}"></td>
    `;

    document.getElementById("cartList").appendChild(row);
}
function showDetails(id) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {
            let drink = data.drinks[0];

            document.getElementById("modalBody").innerHTML = `
                <h2>${drink.strDrink}</h2>
                <img src="${drink.strDrinkThumb}" width="100%">
                
                <p><b>Category:</b> ${drink.strCategory}</p>
                <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
                <p><b>Glass:</b> ${drink.strGlass}</p>
                
                <p><b>Full Instructions:</b></p>
                <p>${drink.strInstructions}</p>
            `;

            document.getElementById("drinkModal").style.display = "block";
        });
}
function closeModal() {
    document.getElementById("drinkModal").style.display = "none";
}