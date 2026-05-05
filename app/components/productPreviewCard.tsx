import type { ProductDTO } from "~/model/productDTO";


interface ProductPreviewCardParameters {
    product: ProductDTO,
    className?: string
}




export   function ProductPreviewCard({product, className}: ProductPreviewCardParameters) {
    return (
        <article className={`@container flex flex-row max-w-150  ${className}`}>
            { <img src={`/productImages/${product.id}_tall.jpg`} 
                    alt={product.name}     
                    className="hidden @sm:block w-75 "                                   
                    />           }
              <div className="">
                <img src={`/productImages/${product.id}_square.jpg`} 
                    alt={product.name}
                    className="rounded-t-lg @sm:hidden "                    
                    />
                <section className="flex flex-col gap-7 
                                    rounded-b-3xl @sm:rounded-tr-3xl @sm:rounded-bl-none
                                    bg-app-White p-6">
                    <p className="text-sm font-sans tracking-[5px] text-app-Grey">{product.category.toUpperCase()}</p>    
                    <h1 className="text-[2rem] mr-3 font-bold font-serif leading-none">{product.name}</h1>
                    <p>{product.description}</p>
                    <div className="flex flex-row gap-5 items-center">
                        <span className="text-[2rem] font-serif leading-none text-app-green-500">${product.salePrice}</span>
                        <span className="leading-none line-through text-sm">${product.normalPrice}</span>
                    </div>
                    <button className="flex flex-row justify-center gap-2 p-3 rounded-2xl text-app-White  bg-app-green-500  hover:bg-app-green-700 hover:cursor-pointer ">
                        <img src="icon-cart.svg" />
                        <span className="font-bold">Add to Cart</span>

                    </button>
                </section>
            </div>  
            
        </article>
    )

}
