import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import FoodCard from "./components/FoodCard";
import SearchFilter from "./components/SearchFilter";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Cart from "./components/Cart";
import CategoryFilter from "./components/CategoryFilter";
import Checkout from "./components/Checkout";
import LandingPage from "./components/LandingPage";
import Footer from "./components/Footer";

import foodData from "./assets/foodData";

import { Toaster } from "react-hot-toast";
function App() {

  // LANDING
  const [showLanding, setShowLanding] =
    useState(true);

  // LOGIN
  const [showLogin, setShowLogin] =
    useState(true);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  // SEARCH
  const [search, setSearch] =
    useState("");

  // CATEGORY
  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("All");

  // CART
  const [cart, setCart] =
    useState([]);

  // PAGINATION
  const [page, setPage] =
    useState(1);

  const itemsPerPage = 20;

  // RESET PAGE WHEN SEARCHING
  useEffect(() => {

    setPage(1);

  }, [search, selectedCategory]);

  // LANDING PAGE

  if (showLanding) {

    return (

      

      <LandingPage

        setShowLogin={setShowLogin}

        setShowLanding={setShowLanding}

      />

    );
  }

  // LOGIN / SIGNUP

  if (!isLoggedIn) {

    return (

      <div>

        {showLogin ? (

          <Login

            setIsLoggedIn={
              setIsLoggedIn
            }

            setShowLogin={
              setShowLogin
            }

          />

        ) : (

          <Signup

            setShowLogin={
              setShowLogin
            }

          />

        )}

      </div>

    );
  }

  // FILTER LOGIC

  let filteredFoods =
    foodData.filter((item) => {

      const matchSearch =
        item.name

          .toLowerCase()

          .includes(
            search.toLowerCase()
          );

      const matchCategory =

        selectedCategory ===
          "All" ||

        item.category ===
          selectedCategory;

      return (
        matchSearch &&
        matchCategory
      );

    });

  // REMOVE DUPLICATES ONLY FOR ALL

  if (
    selectedCategory ===
    "All"
  ) {

    filteredFoods =
      filteredFoods.filter(

        (
          item,
          index,
          self
        ) =>

          index ===

          self.findIndex(

            (t) =>
              t.name ===
              item.name

          )

      );
  }

  // PAGINATION

  const visibleFoods =
    filteredFoods.slice(

      0,

      page * itemsPerPage

    );

  // ADD TO CART

  const addToCart = (
    item
  ) => {

    const existingItem =
      cart.find(

        (c) =>
          c.id === item.id

      );

    if (existingItem) {

      setCart(

        cart.map((c) =>

          c.id === item.id

            ? {

                ...c,

                quantity:
                  c.quantity + 1,

              }

            : c

        )

      );

    } else {

      setCart([

        ...cart,

        {

          ...item,

          quantity: 1,

        },

      ]);

    }

  };

  // INCREASE

  const increaseQuantity = (
    id
  ) => {

    setCart(

      cart.map((item) =>

        item.id === id

          ? {

              ...item,

              quantity:
                item.quantity + 1,

            }

          : item

      )

    );

  };

  // DECREASE

  const decreaseQuantity = (
    id
  ) => {

    setCart(

      cart

        .map((item) =>

          item.id === id

            ? {

                ...item,

                quantity:
                  item.quantity - 1,

              }

            : item

        )

        .filter(

          (item) =>

            item.quantity > 0

        )

    );

  };

  // REMOVE

  const removeItem = (
    id
  ) => {

    setCart(

      cart.filter(

        (item) =>

          item.id !== id

      )

    );

  };

  // LOGOUT

  const handleLogout = () => {

    setIsLoggedIn(false);

    setShowLanding(true);

    setCart([]);

    setSearch("");

    setSelectedCategory(
      "All"
    );

    setPage(1);

  };

  // TOTAL

  const total =
    cart.reduce(

      (
        acc,
        item
      ) =>

        acc +

        item.price *

        item.quantity,

      0

    );

  // CATEGORIES

  const categories = [

    "All",

    ...new Set(

      foodData.map(

        (item) =>

          item.category

      )

    ),

  ];

  // MAIN UI

  return (

    <div>
<Toaster
  position="top-right"
  reverseOrder={false}
/>

      <Navbar

        cart={cart}

        handleLogout={
          handleLogout
        }

      />

      <SearchFilter

        search={search}

        setSearch={setSearch}

      />

      <CategoryFilter

        categories={categories}

        setSelectedCategory={

          setSelectedCategory

        }

      />

      <div className="container">

        {visibleFoods.map(
          (item) => (

            <FoodCard

              key={item.id}

              item={item}

              addToCart={
                addToCart
              }

              cart={cart}

            />

          )
        )}

      </div>

      {visibleFoods.length <

        filteredFoods.length && (

        <div

          style={{

            textAlign:
              "center",

            margin:
              "20px",

          }}

        >

          <button

            className="load-more-btn"

            onClick={() =>

              setPage(
                page + 1
              )

            }

          >

            Load More

          </button>

        </div>

      )}

      <Cart

        cart={cart}

        increaseQuantity={

          increaseQuantity

        }

        decreaseQuantity={

          decreaseQuantity

        }

        removeItem={removeItem}

      />

      <Checkout

        total={total}

        setCart={setCart}

      />

      <Footer />

    </div>

  );
}

export default App;