import { useState, useEffect } from "react";
import Loader from "../components/Loader";
import styled from "styled-components";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductList";
import { FiSearch, FiFilter, FiShuffle } from "react-icons/fi";

const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: auto;
`;

const FilterBar = styled.div`
  display: flex;
  gap: 20px;
  margin: 20px 0px;
  flex-wrap: wrap;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const IconWrapper = styled.span`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #555;
  font-size: 16px;
`;

const SearchInput = styled.input`
  padding: 10px 10px 10px 35px;
  width: 220px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
`;

const SelectWrapper = styled.div`
  position: relative;
`;

const SelectBox = styled.select`
  padding: 10px 10px 10px 35px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 20px;
`;

function Home() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(handler);
  }, [search]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  let filteredProducts = productsData;

  if (category !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (debouncedSearch) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (sort === "in-stock") {
    filteredProducts = filteredProducts.filter((p) => p.inStock === true);
  } else if (sort === "out-of-stock") {
    filteredProducts = filteredProducts.filter((p) => p.inStock === false);
  }

  return (
    <Container>
      <h2>Products List</h2>

      <FilterBar>
        <InputWrapper>
          <IconWrapper>
            <FiSearch />
          </IconWrapper>
          <SearchInput
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputWrapper>

        <SelectWrapper>
          <IconWrapper>
            <FiFilter />
          </IconWrapper>
          <SelectBox
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Mac">Mac</option>
            <option value="iPhone">iPhone</option>
            <option value="iPad">iPad</option>
            <option value="Watch">Watch</option>
            <option value="Accessories">Accessories</option>
          </SelectBox>
        </SelectWrapper>

        <SelectWrapper>
          <IconWrapper>
            <FiShuffle />
          </IconWrapper>
          <SelectBox value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort </option>

            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
            <option value="rating">Rating</option>

            <option value="in-stock">In Stock</option>
          </SelectBox>
        </SelectWrapper>
      </FilterBar>

      <Grid>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))
        ) : (
          <h4 style={{ textAlign: "center", margin: "50px" }}>
            No Product Found
          </h4>
        )}
      </Grid>
    </Container>
  );
}

export default Home;
