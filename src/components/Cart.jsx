import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import { useContext } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { BiRupee } from "react-icons/bi";
import { FaTrashAlt } from "react-icons/fa";
import nodata from "../assets/nodata.png";

const Container = styled.div`
  padding: 25px;
  max-width: 1100px;
  margin: auto;
`;

const Title = styled.h2`
  margin-bottom: 25px;
`;

const Table = styled.div`
  width: 100%;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr 140px 120px 60px;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #e0e0e0;
  gap: 20px;


  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 25px 0;
  }
`;


const ProductImg = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 12px;
  object-fit: cover;
  margin: auto;
`;


const ProductInfo = styled.div`
  text-align: center;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const Name = styled.h3`
  margin: 5px 0;
`;

const PriceText = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 16px;
  margin: 5px 0;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;


const QtyBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  button {
    padding: 6px 12px;
    border-radius: 6px;
    border: 1px solid #aaa;
    background: white;
    cursor: pointer;
    font-size: 16px;

    &:disabled {
      opacity: 0.4;
      cursor: default;
    }
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const ItemTotal = styled.div`
  font-weight: bold;
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;


const RemoveBtn = styled.button`
  background: none;
  border: none;
  font-size: 22px;
  color: #604b4b;
  cursor: pointer;

  &:hover {
    color: #605454;
  }

  @media (max-width: 768px) {
    margin: auto;
  }
`;

const TotalBox = styled.h2`
  margin-top: 30px;
  text-align: right;
  font-size: 24px;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

function CartPage() {
  const { cart, updateQty, removeItem, totalPrice } = useContext(CartContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // simulate fetch
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  if (cart.length === 0) {
    return (
      <>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {" "}
          <img src={nodata} alt="No Product Found" height={500} width={500} />
        </div>
        <h2 style={{ textAlign: "center" }}>Your cart is empty</h2>
       <Link
        to={'/'}
        style={{ color: "black" }}
      > <h5 style={{ textAlign: "center" }}>Continue Shopping</h5></Link>

      </>
    );
  }

  return (
    <Container>
      <Title>Your Cart</Title>

      <Table>
        {cart.map((item) => (
          <Row key={item.id}>
           
            <ProductImg src={item.image} alt={item.name} />

           
            <ProductInfo>
              <Name>{item.name}</Name>
              <PriceText>
                <BiRupee /> {item.price}
              </PriceText>
            </ProductInfo>

           
            <QtyBox>
              <button
                onClick={() => updateQty(item.id, item.qty - 1)}
                disabled={item.qty === 1}
              >
                -
              </button>

              <span style={{ fontSize: "16px", fontWeight: "bold" }}>
                {item.qty}
              </span>

              <button onClick={() => updateQty(item.id, item.qty + 1)}>
                +
              </button>
            </QtyBox>

           
            <ItemTotal>
              <BiRupee /> {item.price * item.qty}
            </ItemTotal>

            
            <RemoveBtn onClick={() => removeItem(item.id)}>
              <FaTrashAlt />
            </RemoveBtn>
          </Row>
        ))}
      </Table>

     
      <TotalBox>
        Total: <BiRupee /> {totalPrice}
      </TotalBox>
    </Container>
  );
}

export default CartPage;
