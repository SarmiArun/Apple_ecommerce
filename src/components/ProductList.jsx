import { useContext } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { BiRupee } from "react-icons/bi";
import { FaStar } from "react-icons/fa";
import { CartContext } from "../context/CartContext";


const Card = styled.div`
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  background: #fff;
  transition: 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 5px 18px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
`;

const Title = styled.h3`
  margin: 10px 0px;
  font-size: 18px;
  color: #222;
`;

const AddButton = styled.button`
  background: ${(props) => (props.disabled ? "#ccc" : "black")};
  color: ${(props) => (props.disabled ? "#666" : "white")};
  padding: 10px 14px;
  border-radius: 6px;
  border: none;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  margin-top: 10px;
  font-size: 14px;
  transition: 0.3s;

  &:hover {
    background: ${(props) => (props.disabled ? "#ccc" : "#333")};
  }
`;
const Rating = styled.p`
  font-size: 18px;
  color: #f4a300;
  display: flex;
  align-items: center;
  margin: 10px 0px;
  justify-content: center;
  gap: 6px;
`;
function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
     <Card>
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "black" }}>
        <ProductImage src={product.image} alt={product.name} />
        <Title>{product.name}</Title>
      </Link>

      <p>
        <BiRupee /> {product.price}
      </p>
      <Rating>
        <FaStar /> {product.rating}
      </Rating>

      <AddButton
        disabled={!product.inStock}
        onClick={() => product.inStock && addToCart(product)}
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </AddButton>
    </Card>
  );
}

export default ProductCard;
