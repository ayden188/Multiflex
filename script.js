const API_KEY="9809549730028ee0731a12ef7b16acce"
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';


async function getMovie(Data) {
    try {
        const reponse=await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&language=fr-FR&sort_by=popularity.desc`)
         Data= await reponse.json()
        showMovie(Data.results)
        console.log(Data);
        
    } catch (error) {
        console.error("Oups, l'API ne répond pas :", error);
    }
}

function showMovie(films) {
    const grille=document.getElementById('film-card')
    if (!grille)  return
    
    grille.innerHTML=""

    films.forEach(film => {
        const carte=document.createElement('div')
        carte.classList.add('movie-card')

        carte.innerHTML=`
        <img src="${IMG_URL + film.poster_path}" alt="${film.title}">
            <div class="card-content">
                <h3>${film.title}</h3>
                <div class="meta">
                    <span>⭐ ${film.vote_average.toFixed(1)}</span>
                    <span>${film.release_date ? film.release_date.split('-')[0] : "N/A"}</span>
                </div>
            </div>`;
            grille.appendChild(carte)
    });
}






const tabs = document.querySelectorAll('.tab-btn');
tabs.forEach(tab => {
     tab.addEventListener('click',()=>{
tabs.forEach(t=> t.classList.remove('active'))
tab.classList.add('active')
    })
});
getMovie()