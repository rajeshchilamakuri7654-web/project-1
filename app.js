const apikey = "a8a7c292b0e84c91884a2d0fcc358ec4";
const blogcontainer = document.getElementById("blog-container");
const searchField = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

async function fetchRandomNews() {
    const apiurl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apikey}`;

    const response = await fetch(apiurl);
    const data = await response.json();
    return data.articles;
}



searchButton.addEventListener("click",  async () => {
    const query = searchField.value.trim();
    if (query!==""){
        try {
            const articles = await fetchNewsQuery(query);

            displayBlogs(articles);
        }catch(error){
            console.log("Error fetching News by query:", error);
            return []
        }
        
    }
})
async function fetchNewsQuery(query) {
    try {
        const apiurl = `https://newsapi.org/v2/everything?q=${query}&from=2026-02-12&to=2026-02-12&sortBy=popularity&pageSize=10&apiKey=${apikey}`;


        const response = await fetch(apiurl);
        const data = await response.json();

        return data.articles;
    }
    catch (error) {
        console.error("Error fetch Random News", error);
        return [];
    }
}

function displayBlogs(articles) {
    blogcontainer.innerHTML = "";

    articles.forEach(article => {
        const blogCard = document.createElement("div");
        blogCard.classList.add("blog-card");

        const img = document.createElement("img");
        img.src = article.urlToImage;
        img.alt = article.title;

        const cardContent = document.createElement("div");
        cardContent.classList.add("card-content");

        const title = document.createElement("h3");
        const truncatedtitle=article.title.length>30?article.title.slice(0,30)+"...":article.title;
        title.textContent=truncatedtitle;
        const description = document.createElement("p");
        description.textContent = article.description;

        cardContent.appendChild(title);
        cardContent.appendChild(description);

        blogCard.appendChild(img);
        blogCard.appendChild(cardContent);
        blogCard.addEventListener("click",()=> {
            window.open(article.url,"_blank");
        })
        blogcontainer.appendChild(blogCard);
    });
}

(async () => {
    try {
        const articles = await fetchRandomNews();
        displayBlogs(articles);
    } catch (error) {
        console.error("Error fetching article:", error);
    }
})();
