import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
    placeHolder?: string,
    onQuery: (query: string) => void;
}

export const SearchBar = ({ placeHolder = 'Busca lo que quieras', onQuery }: Props) => {

    //Se maneja dentro porque es una pieza de estado que solo le importa al searchbar
    const [query, setQuery] = useState('');

    //74. Implementación del Debounce
    useEffect(()=>{
        //console.log('Hola desde useEffect');
        //onQuery(query);
        const timeoutId = setTimeout(()=>{
            onQuery(query);
        }, 700);
        
        return ()=>{
            clearTimeout(timeoutId);
        };

    }, [query, onQuery]);

    //Esto es para que al dar click en 'buscar' se mande a llamar la función de onQuery
    const handleSearch = () => {
        onQuery(query);
        //setQuery('');
    }
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    }

    return (
        <>
            <div className='search-container'>
                <input
                    type="text"
                    placeholder={placeHolder}
                    // Esto es una 'técnica' de input controlado
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    //Este método nos sirve para conocer cuando una persona presiono una tecla
                    onKeyDown={handleKeyDown}
                />
                <button
                    onClick={handleSearch}
                >
                    Buscar
                </button>
            </div>
        </>
    )
}
