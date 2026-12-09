import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ProductList from "../components/ProductList/ProductList";
import { Fragment } from 'react';

function Machines() {
    return (
        <Fragment>
            <Header />
            <ProductList />
            <Footer />
        </Fragment>

    )
}

export default Machines;