export async function getBooks() {
    const response = await fetch("http://localhost:8000/api/books")

    if (!response.ok){
        throw new Error("Nem sikerült lekérni az adatokat.")
    }
    return response.json()
}