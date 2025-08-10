import { useCart } from "@/lib/cartContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-[#FAFAF7] min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Titel */}
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Din varukorg
        </h1>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Varukorgen är tom.</p>
        ) : (
          <div className="max-w-3xl mx-auto">
            {/* Lista med produkter */}
            <ul className="space-y-4">
              {cart.map(item => (
                <li
                  key={item.id}
                  className="flex items-center justify-between bg-white border border-gray-200 shadow-sm p-4 rounded-xl"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-gray-600 text-sm">
                      {item.quantity} x {item.price} kr
                    </p>
                  </div>
                  <p className="font-medium text-gray-800">
                    {item.price * item.quantity} kr
                  </p>
                </li>
              ))}
            </ul>

            {/* Totalsumma */}
            <div className="flex justify-between items-center mt-8 p-4 bg-white rounded-xl shadow-sm border border-gray-200">
              <p className="font-bold text-lg text-gray-800">Totalt</p>
              <p className="font-bold text-lg text-gray-800">{total} kr</p>
            </div>

            {/* Knappar */}
            <div className="flex justify-end mt-6 space-x-4">
              {/* Fortsätt handla-knapp */}
              <button
                onClick={() => navigate("/")} // Ändra till din produktsida om det inte är "/"
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition"
              >
                Fortsätt handla
              </button>

              {/* Gå till kassan-knapp */}
              <button className="px-6 py-3 bg-yellow-400 text-gray-900 rounded-lg font-medium hover:bg-yellow-500 transition">
                Gå till kassan
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
