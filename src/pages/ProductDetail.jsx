
import { useLocation, Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import SectionLabel from '../components/SectionLabel/SectionLabel';
import Panel from '../components/Panel/Panel';

function ProductDetail() {
    const location = useLocation();
    const state = location.state;
    if (!state) {
        return (
            <h2>no products selected</h2>
        )
    }
    const { title, price, model, description, specs = [], image, imageAlt } = state;
    return (
        <>
            <Header />
            <main className="page-container max-w-4xl">
                <Link to="/machines" className="text-sm font-semibold text-accent hover:text-accent-hover">
                    &larr; Back to Machines
                </Link>

                <article data-slot="detail-card" className="surface-card mt-6 overflow-hidden" aria-label="Product details">
                    <header className="flex flex-wrap items-center justify-between 
                    gap-4 border-b border-subtle bg-light-background p-section">
                        <div data-slot="heading-group">
                            <span className="text-xs font-bold tracking-wider text-accent uppercase">Model: {model}</span>
                            <h1 data-slot="product-title" className="mt-1 text-2xl">{title}</h1>
                        </div>
                        <p data-slot="product-price" className="text-2xl font-extrabold text-accent">
                            ${price.toFixed(2)}</p>
                    </header>

                    <div data-slot="card-body"
                        className="grid grid-cols-1 gap-section p-section md:grid-cols-2" >
                        <Panel className="flex items-center justify-center p-4" data-slot="media">
                            <img className="max-h-56 w-full object-contain" data-slot="product-image"
                                src={image} alt={imageAlt} />
                        </Panel>

                        <div data-slot="detail-info" className="flex flex-col gap-section">
                            <section data-slot="overview" aria-label="Workshop overview">
                                <SectionLabel >Workshop Overview</SectionLabel>
                                <p className="leading-relaxed">{description}</p>
                            </section>

                            <Panel data-slot="specs" as="aside" className="flex-1 p-5" aria-label="Key specifications">
                                <SectionLabel >Key Specifications</SectionLabel>
                                <ul className="list-disc space-y-2 pl-5 text-sm">
                                    {specs.map((spec) => (
                                        <li key={spec}>{spec}</li>
                                    ))}
                                </ul>
                            </Panel>
                        </div>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    )
}

export default ProductDetail
