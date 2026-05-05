import type { Route } from "./+types/product";
import { getDefaultProduct } from "~/model/productDTO";
import type { ProductDTO } from "~/model/productDTO";
import { ProductPreviewCard } from "~/components/productPreviewCard";


export function clientLoader({}: Route.ClientLoaderArgs): ProductDTO {
  return getDefaultProduct()
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home(args: Route.ComponentProps) {
  
  return <>
    <ProductPreviewCard product={args.loaderData} className="w-93.75 sm:w-3xl" />
  </>;
}
