function ProductGrid({ className = " ", children, ...props }) {
    return (<div  {...props}
        className={`grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
        {children}
    </div>);
}

export default ProductGrid;