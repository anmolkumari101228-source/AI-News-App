const apiKey = "ab15f0f4faf43ac3f31fc3ff5f2c03ce";
const container = document.getElementById("news-container");

async function getNews(query = "Artificial Intelligence") {

    const url =
    `https://gnews.io/api/v4/search?q=${query}&lang=en&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        container.innerHTML = "";

        data.articles.forEach(article => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
            <img src="${article.image || 'https://via.placeholder.com/300'}">
            <div class="card-content">
                <h3>${article.title}</h3>
                <p>${article.description || "No description"}</p>
                <a href="${article.url}" target="_blank">Read More</a>
            </div>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.log(error);
        container.innerHTML =
        "<h2>Error loading news</h2>";
    }
}

function searchNews() {
    const query = document.getElementById("search").value;
    getNews(query);
}

getNews();