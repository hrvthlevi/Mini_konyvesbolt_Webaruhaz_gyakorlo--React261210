# Mini Könyvesbolt Webáruház

Egy gyakorlási célból készített mini webáruház, amelyben könyveket és kategóriákat lehet kezelni. A projekt célja a Laravel backend és a React + TypeScript frontend összekapcsolásának, valamint a GraphQL API használatának gyakorlása.

## 1. Technológiák

### Backend
- PHP
- Laravel
- Lighthouse GraphQL
- MySQL / MariaDB

### Frontend
- React
- TypeScript
- Vite
- React Router
- React Context API

### Fejlesztői környezet
- XAMPP
- Composer
- npm
- Git és GitHub
- GraphiQL

---

## 2. Projektstruktúra

A projekt egyetlen Git repositoryban tartalmazza a backendet és a frontendet.

```text
Mini_Konyvesbolt_webaruhaz/
│
├── backend/
│   ├── app/
│   │   └── Models/
│   │       ├── Book.php
│   │       └── Category.php
│   ├── config/
│   │   └── cors.php
│   ├── database/
│   │   └── migrations/
│   ├── graphql/
│   │   └── schema.graphql
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   │   └── ShopContext.tsx
│   │   ├── pages/
│   │   │   ├── AdminPage.tsx
│   │   │   └── BooksPage.tsx
│   │   ├── services/
│   │   │   ├── bookService.ts
│   │   │   └── categoryService.ts
│   │   ├── types/
│   │   │   ├── Book.ts
│   │   │   └── Category.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 3. Backend kialakítása

### Laravel inicializálása

A backend Laravel keretrendszerrel készült. A projekt külön `backend` mappában található.

A Lighthouse GraphQL csomag telepítése:

```bash
composer require nuwave/lighthouse
```

A GraphQL séma publikálása:

```bash
php artisan vendor:publish --tag=lighthouse-schema
```

A séma helye:

```text
backend/graphql/schema.graphql
```

### Adatbázis

A projekt MySQL adatbázist használ, amelyet XAMPP segítségével futtatunk.

Adatbázis neve:

```text
mini_konyvesbolt
```

A Laravel `.env` konfigurációja:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3307
DB_DATABASE=mini_konyvesbolt
DB_USERNAME=root
DB_PASSWORD=
```

### Adatbázistáblák

**categories tábla:**

| Mező | Típus |
|---|---|
| id | Primary Key |
| name | String |
| created_at | Timestamp |
| updated_at | Timestamp |

**books tábla:**

| Mező | Típus |
|---|---|
| id | Primary Key |
| title | String |
| author | String |
| price | Decimal |
| category_id | Foreign Key |
| created_at | Timestamp |
| updated_at | Timestamp |

A `books.category_id` mező a `categories.id` mezőre hivatkozik.

A kapcsolat kialakításánál `cascadeOnDelete()` beállítást alkalmaztunk. Ez azt jelenti, hogy egy kategória törlésekor a hozzá tartozó könyvek is törlődhetnek.

### Eloquent modellek

A `Book` modellben `BelongsTo` kapcsolatot alakítottunk ki:

```php
public function category(): BelongsTo
{
    return $this->belongsTo(Category::class);
}
```

A `Category` modellben `HasMany` kapcsolat található:

```php
public function books(): HasMany
{
    return $this->hasMany(Book::class);
}
```

A modellekben Laravel `#[Fillable]` attribútumot használunk a tömeges hozzárendelés engedélyezett mezőinek meghatározására.

---

## 4. GraphQL API

A projekt REST API helyett GraphQL-t használ. A GraphQL működését a Laravel Lighthouse csomag biztosítja.

### GraphQL séma

A séma két fő típust tartalmaz:

- `Book`
- `Category`

A lekérdezések a `Query`, az adatokat módosító műveletek pedig a `Mutation` típusban találhatók.

### Query műveletek

```graphql
type Query {
    books: [Book!]! @all
    categories: [Category!]! @all
}
```

A `books` az összes könyvet, a `categories` pedig az összes kategóriát kérdezi le.

### Mutation műveletek

A projektben az alábbi CRUD-műveleteket alakítottuk ki:

| Művelet | GraphQL mutation |
|---|---|
| Könyv létrehozása | createBook |
| Könyv módosítása | updateBook |
| Könyv törlése | deleteBook |
| Kategória létrehozása | createCategory |
| Kategória módosítása | updateCategory |
| Kategória törlése | deleteCategory |

A Lighthouse direktívái közül többek között az alábbiakat használjuk:

- `@all`: összes rekord lekérdezése.
- `@create`: új rekord létrehozása.
- `@update`: meglévő rekord módosítása.
- `@delete`: rekord törlése.
- `@belongsTo`: kapcsolódó rekord lekérdezése.
- `@hasMany`: kapcsolódó rekordok lekérdezése.
- `@spread`: input mezők továbbítása a megfelelő argumentumokként.
- `@eq`: szűrés egyenlőség alapján.

### Példa GraphQL lekérdezés

```graphql
query {
    books {
        id
        title
        author
        price
        category_id
    }
}
```

### Példa könyv létrehozására

```graphql
mutation {
    createBook(
        input: {
            title: "A Gyűrűk Ura"
            author: "J. R. R. Tolkien"
            price: 5990
            category_id: 1
        }
    ) {
        id
        title
        author
        price
    }
}
```

A GraphQL műveleteket GraphiQL felületen is teszteltük.

---

## 5. Frontend kialakítása

A frontend React és TypeScript használatával, Vite segítségével készült.

### TypeScript típusok

A könyvek és kategóriák külön típusdefiníciót kaptak.

`Book.ts`:

```ts
export type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  category_id: number;
};
```

`Category.ts`:

```ts
export type Category = {
  id: number;
  name: string;
};
```

A típusok biztosítják, hogy a frontend megfelelő adatszerkezettel dolgozzon.

### GraphQL szolgáltatások

A GraphQL kommunikáció külön service fájlokba került.

**bookService.ts:**
- `getBooks()`
- `createBook()`
- `updateBook()`
- `deleteBook()`

**categoryService.ts:**
- `getCategories()`
- `createCategory()`
- `updateCategory()`
- `deleteCategory()`

A service függvények a `fetch()` segítségével küldenek POST kéréseket a Laravel GraphQL végpontjára.

GraphQL végpont:

```text
http://localhost:8000/graphql
```

A válaszokat JSON formátumban dolgozzuk fel. A függvények ellenőrzik a HTTP-választ és a GraphQL `errors` mezőjét is.

---

## 6. ShopContext és Context API

A React Context API segítségével központi állapotkezelést alakítottunk ki.

A `ShopContext.tsx` felelős a közösen használt adatok és funkciók eléréséért.

### Tárolt állapotok

| State | Feladat |
|---|---|
| books | Könyvek tárolása |
| categories | Kategóriák tárolása |
| favorites | Kedvenc könyvek azonosítói |
| cart | Kosárban szereplő könyvek azonosítói |

### Fontos függvények

- `addFavorite(id)`: könyv hozzáadása a kedvencekhez vagy eltávolítása onnan.
- `addToCart(id)`: könyv hozzáadása a kosárhoz.
- `refreshBooks()`: könyvek újratöltése a backendről.
- `refreshCategories()`: kategóriák újratöltése a backendről.

### useEffect

A `useEffect()` segítségével az alkalmazás indulásakor betöltjük a könyveket és kategóriákat.

```tsx
useEffect(() => {
  getBooks()
    .then(setBooks)
    .catch((error) => {
      console.error(error);
    });

  getCategories()
    .then(setCategories)
    .catch((error) => {
      console.error(error);
    });
}, []);
```

Az üres függőségi tömb (`[]`) azt jelenti, hogy a hatás a komponens első betöltésekor fut le.

### Provider

A `ShopProvider` biztosítja a Context elérhetőségét az alkalmazás komponensei számára.

A `main.tsx` fájlban:

```tsx
<StrictMode>
  <ShopProvider>
    <App />
  </ShopProvider>
</StrictMode>
```

A `useShop()` egy saját hook, amellyel a komponensek hozzáférnek a Context értékeihez.

---

## 7. Elkészült funkciók

### Könyvek kezelése

Az Admin oldalon megvalósítottuk a teljes könyv CRUD-folyamatot:

- Könyv hozzáadása.
- Meglévő könyv módosítása.
- Könyv törlése megerősítő ablak segítségével.
- Könyvek megjelenítése.
- Könyv kategóriájának kiválasztása legördülő listából.

Sikeres művelet után a `refreshBooks()` frissíti a könyvlistát.

### Kategóriák kezelése

Az Admin oldalon megvalósítottuk a kategóriák CRUD-folyamatát:

- Kategóriák megjelenítése.
- Új kategória hozzáadása.
- Meglévő kategória módosítása.
- Kategória törlése megerősítéssel.

Sikeres művelet után a `refreshCategories()` frissíti a kategóriák listáját.

Kategória törlésekor a hozzá kapcsolódó könyvek is törlődhetnek a beállított adatbázis-kapcsolat miatt.

### Kedvencek és kosár

A Contextben már kialakítottuk az alapvető állapotkezelést:

- Könyvek hozzáadása a kedvencekhez.
- Könyvek hozzáadása a kosárhoz.

A kosár és a kedvencek további funkcióinak fejlesztése még hátravan.

---

## 8. CORS konfiguráció

A frontend és a backend külön porton fut, ezért szükség volt a CORS konfigurációra.

A `backend/config/cors.php` fájlban engedélyeztük a frontend címét:

```php
'allowed_origins' => ['http://localhost:5173'],
```

A GraphQL végpontot is felvettük az engedélyezett útvonalak közé:

```php
'paths' => ['api/*', 'graphql', 'sanctum/csrf-cookie'],
```

Ennek köszönhetően a React alkalmazás képes kommunikálni a Laravel backenddel.

---

## 9. A projekt futtatása

### Backend indítása

A backend mappában:

```bash
cd backend
```

Függőségek telepítése:

```bash
composer install
```

Adatbázis-migrációk futtatása:

```bash
php artisan migrate
```

Laravel szerver indítása:

```bash
php artisan serve
```

A backend alapértelmezett címe:

```text
http://localhost:8000
```

GraphQL végpont:

```text
http://localhost:8000/graphql
```

### Frontend indítása

Egy másik terminálban:

```bash
cd frontend
```

Függőségek telepítése:

```bash
npm install
```

Fejlesztői szerver indítása:

```bash
npm run dev
```

A frontend alapértelmezett címe:

```text
http://localhost:5173
```

A MySQL adatbázisnak előtte futnia kell az XAMPP segítségével.

---

## 10. Tanulási jegyzet

### Mi az a CRUD?

A CRUD az adatkezelés négy alapvető műveletének rövidítése:

| Művelet | Jelentés | Projektpélda |
|---|---|---|
| Create | Létrehozás | Új könyv hozzáadása |
| Read | Lekérdezés | Könyvek megjelenítése |
| Update | Módosítás | Könyv adatainak megváltoztatása |
| Delete | Törlés | Könyv eltávolítása |

### Mi az a GraphQL?

A GraphQL egy API-lekérdezési nyelv és futtatókörnyezet. Segítségével a kliens pontosan meghatározhatja, milyen adatokat szeretne lekérni.

A REST API-val szemben GraphQL esetén a különböző lekérdezések és módosítások egy közös végponton keresztül érhetők el.

A projektben:

```text
POST http://localhost:8000/graphql
```

### Mi a különbség a Query és a Mutation között?

- Query: adatok lekérdezésére szolgál.
- Mutation: adatok módosítására szolgál, például létrehozásra, frissítésre és törlésre.

### Mi az a Laravel Eloquent?

Az Eloquent a Laravel ORM rendszere. Lehetővé teszi az adatbázis kezelését PHP modelleken keresztül.

Például:

```php
Book::all();
```

Lekéri az összes könyvet.

```php
Book::create([...]);
```

Új könyvet hoz létre.

### Mi az a React Context API?

A Context API lehetővé teszi, hogy több komponens közös adatokat használjon anélkül, hogy minden komponensen keresztül props formájában kellene továbbadni azokat.

A projektben a `ShopContext` tárolja a könyveket, kategóriákat, kedvenceket és kosáradatokat.

### Mi az a useState?

A `useState` React hook, amellyel komponensenkénti állapotokat kezelhetünk.

Példa:

```tsx
const [title, setTitle] = useState("");
```

- `title`: az aktuális állapot.
- `setTitle`: az állapot módosítására szolgáló függvény.

### Mi az a useEffect?

A `useEffect` olyan műveletek végrehajtására szolgál, amelyek a komponens megjelenítéséhez kapcsolódnak, például adatok betöltésére.

### Mi az a Promise és az async/await?

Az aszinkron műveletek lehetővé teszik, hogy a program ne blokkolja a teljes működést egy hosszabb művelet, például egy API-kérés alatt.

Példa:

```tsx
const data = await getBooks();
setBooks(data);
```

Az `await` megvárja az aszinkron művelet eredményét.

### Mi az a fetch?

A `fetch()` böngészőben elérhető API, amellyel HTTP-kéréseket küldhetünk.

A projektben a React frontend ezzel kommunikál a Laravel GraphQL végpontjával.

---

## 11. Hátralévő feladatok

A projekt jelenlegi állapota után az alábbi fejlesztések következnek:

- [ ] Kosár mennyiségkezelése.
- [ ] Könyv eltávolítása a kosárból.
- [ ] Kosár végösszegének kiszámítása.
- [ ] Kosár kiürítése.
- [ ] Kedvencek külön oldalának kialakítása.
- [ ] Kedvencek eltávolítása.
- [ ] Keresés cím és szerző alapján.
- [ ] Kategória szerinti szűrés.
- [ ] Könyvek rendezése ár szerint.
- [ ] Felhasználói felület véglegesítése.
- [ ] Reszponzív megjelenés.
- [ ] Frontend és backend tesztelése.
- [ ] README és projekt dokumentáció véglegesítése.

---

## 12. Összegzés

A projekt során egy Laravel alapú GraphQL backend és egy React + TypeScript frontend összekapcsolását valósítottuk meg.

A backend biztosítja az adatbázis kezelését és a GraphQL API működését, míg a frontend a felhasználói felületért és az állapotkezelésért felelős.

A könyvek és kategóriák teljes CRUD-funkciója elkészült, a kedvencek és a kosár alapvető állapotkezelése pedig már működik.

A fejlesztés további célja a webáruház felhasználói funkcióinak befejezése, a tesztelés és a dokumentáció véglegesítése.
