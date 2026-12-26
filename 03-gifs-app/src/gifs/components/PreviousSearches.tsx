import React from 'react'


interface Props{
    searches: string[];
    onLabelClicked: (term:string) => void;
}

// Esto también es una desestructuración de props, pero con FC (Function Component) y tipado de Props
export const PreviousSearches: React.FC<Props> = ({searches, onLabelClicked}) => {
    return (
        <>
            <div className='previous-searches'>
                <h2>Búsquedas previas</h2>
                <ul className='previous-searches-list'>
                    { 
                        searches.map((term)=>(
                            <li key={term}
                            onClick={ ()=>{ onLabelClicked(term) } }
                            >
                                {term}
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}
