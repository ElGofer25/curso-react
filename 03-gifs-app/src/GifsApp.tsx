import { useState } from 'react';
import './index.css'
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifsList } from './gifs/components/GifsList';
import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action';
import type { Gif } from './gifs/interfaces/gif.interface';



export const GifsApp = () => {

  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const handleTermClicked = (term: string) => {
    console.log({ term })
  };

  //**Nombramos como query a la busqueda --> Sección 75. Busquedas
  const handleSearch = async (query: string = '') => {
    query = query.trim().toLocaleLowerCase();

    if (query.length === 0) return;

    //Para evitar busquedas duplicadas
    if (previousTerms.includes(query)) return;

    //Para limitar a ocho elementos
    setPreviousTerms([query, ...previousTerms].slice(0, 8));

    //*Sección 77 */
    const gifs = await getGifsByQuery(query);
    setGifs(gifs);
  };

  return (
    <>
      {/* Header */}
      <CustomHeader title='Buscador de gifs' />

      <SearchBar
        placeHolder='Buscar'
        onQuery={handleSearch}
      />

      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      <GifsList gifs={gifs} />
    </>
  )
}

// Clase 69, primer función Gifs App
// export const GifsApp = () => {
//     return (
//         <>
//         {/* Clase 69. Gifs*/}
//             {/* Header */}
//             <div className='content-center'>
//                 <h1>Buscador de Gifs</h1>
//                 <p>Descubre y comparte el gif perfecto</p>
//             </div>

//             {/* Search */}
//             <div className='search-container'>
//                 <input type="text" placeholder='Buscar gifs' />
//                 <button>Buscar</button>
//             </div>

//             {/* Búsquedas previas */}
//             <div className='previous-searches'>
//                 <h2>Búsquedas previas</h2>
//                 <ul className='previous-searches-list'>
//                     <li>Goku</li>
//                     <li>Saitama</li>
//                     <li>Orsted</li>
//                 </ul>
//             </div>

//             {/* Gifs*/}
//             <div className='gifs-container'>
//                 {
//                     mockGifs.map( (gif)=>(
//                         <div key={gif.id} className='gif-card'>
//                             <img src={gif.url} alt={gif.title} />
//                             <h3>{gif.title}</h3>
//                             <p>
//                                 {gif.width}x{gif.height}( 1.5mb )
//                             </p>
//                         </div>
//                     ) )
//                 }
//             </div>
//         </>
//     )
// }
