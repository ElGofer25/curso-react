import React from 'react'
import { CustomHeader } from './CustomHeader';


interface CustomPlaceHolder{
    placeHolder?: string
}

export const SearchBar = ({placeHolder = 'Busca lo que quieras'}:CustomPlaceHolder) => {
    return (
        <>
            <div className='search-container'>
                <input type="text" placeholder={placeHolder} />
                <button>Buscar</button>
            </div>
        </>
    )
}
