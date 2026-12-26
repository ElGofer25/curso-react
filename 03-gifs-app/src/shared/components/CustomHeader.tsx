import React from 'react'



//Lo recomendable es parametrizarlo, para ello usamos una interface
interface Props{
    title:string;
    description?: string;
}


export const CustomHeader = ({title, description}:Props) => {
    return (
        <>
            <div className='conten-center'>
                <h1>
                    { title }
                </h1>
                { description && <p>{description}</p>}
            </div>
        </>
    )
}
