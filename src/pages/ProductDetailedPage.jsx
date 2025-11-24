import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import { useParams, Link } from "react-router-dom";
import products from "../data/products.json";
import { useContext } from "react";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { BiRupee } from "react-icons/bi";
import { FaStar } from "react-icons/fa";
import bg from "./bg.jpg";

const Container = styled.div`
  padding-bottom: 40px;
  font-family: "Poppins", sans-serif;
`;

const BreadCrumbSection = styled.div`
  background-image: url(${bg});
  background-size: cover;
  background-position: center;
  padding: 120px 20px;
  text-align: center;
  position: relative;
  margin-bottom: 35px;

  &:before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
  }

  h2 {
    position: relative;
    color: #fff;
    z-index: 2;
    font-size: 32px;
    margin-bottom: 8px;

    @media (max-width: 480px) {
      font-size: 24px;
    }
  }
`;

const BreadCrumb = styled.div`
  position: relative;
  z-index: 2;
  color: #eee;
  font-size: 14px;

  a {
    color: #fff;
    text-decoration: none;
  }

  span {
    margin: 0 8px;
  }
`;

const DetailWrapper = styled.div`
  max-width: 1100px;
  margin: 80px auto auto;
  display: flex;
  gap: 40px;
  align-items: flex-start;
  padding: 0 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 25px;
  }
`;

const ProductImage = styled.img`
  width: 420px;
  max-width: 100%;
  border-radius: 12px;

  @media (max-width: 768px) {
    width: 80%;
    margin: auto;
  }
`;

const Price = styled.p`
  font-size: 24px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 15px 0;

  @media (max-width: 480px) {
    font-size: 20px;
    justify-content: center;
  }
`;

const Rating = styled.div`
  font-size: 18px;
  margin: 10px 0px;
  color: #f4a300;
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 480px) {
    font-size: 16px;
    justify-content: center;
  }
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

function ProductDetailedPage() {
     const { id } = useParams();
  const { addToCart } = useContext(CartContext);
   const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // simulate fetch
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;


  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <Container>
      <BreadCrumbSection>
        <h2>{product.name}</h2>

        <BreadCrumb>
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/">{product.category}</Link>
          <span>›</span>
          <strong>{product.name}</strong>
        </BreadCrumb>
      </BreadCrumbSection>

      <DetailWrapper>
        <ProductImage src={product.image} alt={product.name} />

        <div>
          <h2 style={{ fontSize: "26px", marginBottom: "0" }}>
            {product.name}
          </h2>

          <Rating>
            <FaStar /> {product.rating}
          </Rating>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.6",
              marginBottom: "20px",
              color: "#444",
              textAlign: "justify",
            }}
          >
            {product.description}
          </p>

          <Price>
            <BiRupee /> {product.price}
          </Price>

          <AddButton
            disabled={!product.inStock}
            onClick={() => product.inStock && addToCart(product)}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </AddButton>
        </div>
      </DetailWrapper>
    </Container>
  );
}

export default ProductDetailedPage;
