import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'

const ProductDetail = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => setProduct(data));
    }, [id]);

    if (!product) return <p>Loading....</p>;
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
  <div className="flex justify-center">
    <img 
      src={product.image} 
      alt={product.title} 
      className="w-64 h-64 object-contain"
    />
  </div>

  <h2 className="mt-4 text-2xl font-bold text-gray-800 dark:text-gray-200">
    {product.title}
  </h2>

  <h3 className="mt-2 text-gray-600 dark:text-gray-400">
    {product.description}
  </h3>

  <h3 className="mt-2 text-sm text-blue-600 dark:text-blue-400 font-semibold uppercase">
    {product.category}
  </h3>

  <p className="mt-3 text-xl font-semibold text-green-600">
    Price: ${product.price}
  </p>

  <button 
    onClick={() => dispatch(addToCart(product))} 
    className="mt-5 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
  >
    Add to Cart
  </button>
</div>

  )
}

export default ProductDetail
