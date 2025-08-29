import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./productSlice"; // Assuming you have a productSlice.js file with a fetchProducts action
import { useEffect } from "react";


function ProductView() {
    const dispatch = useDispatch();
    const product = useSelector((state) => state.product);

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    return (
        <div>
            <h1>Product Details</h1>
            {product.loading && <div>Loading...</div>}
            {product.error && <div>Error: {product.error}</div>}
            {product.products.length > 0 && (
                <div>
                    {product.products.map((item) => (
                        <div key={item.id}>
                            <h2>{item.title}</h2>
                            <p>Price: ${item.price}</p>
                            <img src={item.image} alt={item.title} style={{ width: "100px" }} />
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductView;
