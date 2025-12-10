
import { useCart } from '../../hooks/useCart'; 

const ProductDetailPage = () => {
  const { id } = useParams();
  const { currentProduct, loading, getProductById } = useProducts();
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  
  const { addItem } = useCart();

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
  }, [id]);

  const handleAddToCart = () => {
    addItem(currentProduct, quantity);
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  
};