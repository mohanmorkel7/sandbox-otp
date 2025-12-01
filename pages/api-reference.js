import Header from '../components/layout/Header'
import ProductsTabs from '../components/api-reference/ProductsTabs'
import Support from '../components/common/Support'
import Footer from '../components/layout/Footer'

function ApiReferencePage() {
    return (
        <div>
            <Header />
            <ProductsTabs />
            {/* <Support /> */}
            <Footer />
        </div>
    )
}

export default ApiReferencePage