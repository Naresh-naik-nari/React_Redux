import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "./redux/products/productsReduser";

const Products = () => {
    const product = useSelector(state => state.products);
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    return (
        <div>
            <h1>Products</h1>
            <p>This is a simple functional component to display products.</p>
            {product.loading ? (
                <h2>Loading...</h2>
            ) : product.error ? (
                <h2>{product.error}</h2>
            ) : (
                <div>
                    {product.products && product.products.map((item) => (
                        <div key={item.id}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <p>Price: ${item.price}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;
