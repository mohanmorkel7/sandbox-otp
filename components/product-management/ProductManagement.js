import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductManagementForm from "./ProductManagementForm";
import { useLoginStatus } from '../../hooks/useLoginStatus';

function ProductManagement() {
    const [productManagementData, setProductManagementData] = useState({});
    const { token } = useLoginStatus();

    const user = JSON.parse(localStorage.getItem("user"))

    useEffect(() => {
        if (token) {
            // axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}product-management`, {
            axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}product-management/fetch`, {
                headers: {
                    Authorization: "JWT "+localStorage.getItem("token"),
                    entityid : user.entity_id
                }
            })
                .then(res => {
                    setProductManagementData(res.data);
                })
                .catch(err => {
                    setProductManagementData({})
                    console.log(err)
                })
        }
    }, [token])

    return (
        <div>
            {/* <Header /> */}
            <div className='bg-white wrapper p-12'>
                <div>
                    <div>

                       
                        <ProductManagementForm
                            userToken={token}
                            productManagementData={productManagementData}
                            setProductManagementData={setProductManagementData}
                        />

                    </div>
                </div>
            </div>
            {/* <Footer /> */}
        </div>
    )
}

export default ProductManagement