import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchProducts, 
  fetchProductById, 
  fetchProductsByCategory,
  fetchDiscountedProducts 
} from '../store/slices/productsSlice';

export const useProducts = () => {
  const dispatch = useDispatch();
  const { 
    products, 
    currentProduct, 
    categoryProducts,
    currentCategory,
    discountedProducts,
    loading, 
    error 
  } = useSelector((state) => state.products);

  const getAllProducts = (limit = null) => {
    dispatch(fetchProducts({ limit }));
  };

  const getProductById = (id) => {
    dispatch(fetchProductById(id));
  };

  const getProductsByCategory = (categoryId, limit = null) => {
    dispatch(fetchProductsByCategory({ categoryId, limit }));
  };

  const getDiscountedProducts = () => {
    dispatch(fetchDiscountedProducts());
  };

  return {
    products,
    currentProduct,
    categoryProducts,
    currentCategory,
    discountedProducts,
    loading,
    error,
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getDiscountedProducts,
  };
};