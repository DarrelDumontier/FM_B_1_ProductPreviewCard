



export type ProductDTO = {
    id: string,
    category: "perfume",
    name: string,
    description: string,
    normalPrice: number,
    salePrice: number
    
}




export function getDefaultProduct(): ProductDTO {
    return {
        id: `d0e04469-1a56-4f67-b994-05fc1833146a`,
        category:"perfume",
        name: `Gabrielle Essence Eau De Parfum`,
        description: `A floral, solar and voluptuous interpretation composed by Olivier Polge, 
  Perfumer-Creator for the House of CHANEL.`,
        normalPrice: 169.99,
        salePrice: 149.99



    }

}