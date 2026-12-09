import Card from "../Card/Card";
import ProductGrid from "../ProductGrid/ProductGrid";
import { useEffect, useState } from "react";
// TODO (Hook): import { useState } from "react";
//use effect is a hook to sync between component and external systems ( api backend, local storage) => side effect 
function ProductList() {
    useEffect(() => {
        //call the api or the storage

        return () => { }
    }, []) // empty array helps to control when the effect run 
    // [] it will run one time on mount first render
    //[showInStock] it will run on mount and each time the showinStock variables changes
    // TODO (Hook): const [showInStock, setShowInStock] = useState(false);
    const [showInStock, setShowInStock] = useState(false);
    const products = [ //api call : get products from backend =? later on we will fetch product from API.
        {
            id: 1,
            image: '/images/harbsew-logo-640w.webp',
            imageAlt: 'Juki DDL-8700 industrial sewing machine',
            inStock: true,
            title: 'Juki DDL-8700',
            specs: ['5,500 SPM High-Speed Lockstitch', 'Quiet Servo Motor Included', 'Light to Medium Fabrics'],
            price: 749.0,
            description: 'High-speed industrial lockstitch machine ideal for tailoring workshops.',
            model: 'DDL-8700-IND'
        },
        {
            id: 2,
            image: '/images/harbsew-logo-640w.webp',
            imageAlt: 'Brother CS7000X computerized sewing machine',
            inStock: true,
            title: 'Brother CS7000X',
            specs: ['70 Built-in Stitches', 'Automatic Needle Threader', 'Wide Table Included'],
            price: 239.99,
            description: 'High-speed industrial lockstitch machine ideal for tailoring workshops.',
            model: 'CS7000X-DOM'
        },
        {
            id: 3,
            image: '/images/harbsew-logo-640w.webp',
            imageAlt: 'Janome HD3000 heavy-duty sewing machine',
            inStock: false,
            title: 'Janome HD3000',
            specs: ['Heavy-Duty Aluminum Body', '18 Built-in Stitches', 'Hard Cover Included'],
            price: 499.5,
            description: 'High-speed industrial lockstitch machine ideal for tailoring workshops.',
            model: 'HD3000-MECH'
        }
    ];

    const filteredProducts = showInStock ? products.filter(product => product.inStock) : products;
    return (
        <main id="machines" className="machines-section page-container max-w-5xl">
            <div className="flex items-center justify-start mb-6">
                {/* TODO (Hook): add onClick={() => setShowInStock((prev) => !prev)} and toggle label */}
                <button
                    type="button"

                    onClick={() => {
                        setShowInStock((prev) => { return !prev; })

                    }}

                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold shadow-xs transition-colors
                        ${showInStock ? 'border-accent bg-accent text-white hover:bg-accent-hover'
                            :
                            'border-subtle bg-white text-heading hover:border-accent hover:text-accent'
                        }
                        
                        `}
                > {showInStock ? '✓ In Stock Only' : 'In Stock Only'}
                </button>
            </div>

            <ProductGrid>
                {filteredProducts.map((product) => (
                    <Card
                        key={product.id}
                        {...product}
                    />
                ))}
            </ProductGrid>
        </main>
    )
}
export default ProductList;
