import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import styled, { keyframes } from "styled-components";
import logo from "../assets/logo.png";
import cartlogo from "../assets/cart.png";

const NavBar = styled.nav`
  padding: 15px 25px;
  background: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.1);
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
`;

const CartLink = styled(Link)`
  text-decoration: none;
  font-size: 18px;
  color: #000;
  padding: 8px 15px;

  transition: 0.2s;
`;
const CartIconWrapper = styled.div`
  position: relative;
  display: inline-block;
`;
const pop = keyframes`
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); }
`;

const CartCountBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -15px;
  background: #030303;
  color: white;
  padding: 3px 7px;
  font-size: 12px;
  border-radius: 50%;
  font-weight: bold;
  animation: ${pop} 0.3s ease-out;
`;

function Navbar() {
  const { cart } = useContext(CartContext);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <NavBar>
      <LogoLink to="/">
        <img src={logo} alt="Apple Logo" width="50" height="50" />
      </LogoLink>

      <CartLink to="/cart">
        <CartIconWrapper>
          <img src={cartlogo} alt="cart Logo" width="20" height="24" />
          {cartCount > 0 && <CartCountBadge>{cartCount}</CartCountBadge>}
        </CartIconWrapper>
      </CartLink>
    </NavBar>
  );
}

export default Navbar;
