export async function searchMovies(query) {
    const url = `https://api.themoviedb.org/3/search/movie?api_key=78a2821620dc25bb356fb8e14b28c05c&query=${query}`

    const response = await fetch(url)
    const data = await response.json()
    return data.results
        
}

export async function TopRatedMovies() {
        const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=78a2821620dc25bb356fb8e14b28c05c&language=en-US&page=1`

        const response = await fetch(url)
        const data = await response.json()
        return data.results

    }

export async function PopularMovies() {
        const url = `https://api.themoviedb.org/3/movie/popular?api_key=78a2821620dc25bb356fb8e14b28c05c&language=en-US&page=1`

        const response = await fetch(url)
        const data = await response.json()
        return data.results
    }

export async function searchPersons(query) {

    const url = `https://api.themoviedb.org/3/search/person?api_key=78a2821620dc25bb356fb8e14b28c05c&query=${query}`

    const response = await fetch(url)
    const data = await response.json()
    return data.results    
}


