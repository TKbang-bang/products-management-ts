interface Product {
  id?: number;
  name: string;
  price: number;
  stock: number;
  category?: string;
  category_id?: number;
  created_at?: Date;
  updated_at?: Date;
}

export default Product;
