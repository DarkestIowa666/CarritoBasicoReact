import { data } from '../data';

const ProductList = ({
	allProducts,
	setAllProducts,
	total,
	setTotal,
	contadorItems,
	setContadorItems
}) => {
	
	const onAddProduct = product => {
		let cantidad = 0
		if (allProducts.find(item => item.id === product.id)) {
			const products = allProducts.map(item =>
				item.id === product.id
					? { ...item, quantity: item.quantity + 1 }
					: item
			);
			setContadorItems(contadorItems+1)
			setTotal(total + product.price * product.quantity);
			
			return setAllProducts([...products]);
		}
		setContadorItems(contadorItems+1)
		setTotal(total + product.price * product.quantity);
		setAllProducts([...allProducts, product]);
	};

	return (
		<div className='container-items'>
			{data.map(product => (
				<div className='item' key={product.id}>
					<figure>
						<img src={product.img} alt={product.nameProduct} />
					</figure>
					<div className='info-product'>
						<h2>{product.nameProduct}</h2>
						<p className='price'>${product.price}</p>
						<button onClick={() => onAddProduct(product)}>
							Añadir al carrito
						</button>
					</div>
				</div>
			))}
		</div>
	);
};

export default ProductList
