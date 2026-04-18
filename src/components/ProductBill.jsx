function ProductBill({ cart, selectedPromo, showOnlyTotal = false }) {
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * (item.qty || item.quantity || 1),
    0,
  );

  const platformFee = 7;
  const deliveryCharges = totalPrice < 300 ? 30 : 0;
  const discount = selectedPromo ? selectedPromo.discount : 0;

  const finalTotal = totalPrice + platformFee + deliveryCharges - discount;

  return (
    <div className="p-5 mt-3 bg-white rounded-lg shadow h-fit">
      <h2 className="mb-4 font-semibold">
        {showOnlyTotal
          ? "Price Details"
          : `Product bill (${cart.length} Items)`}
      </h2>

      {/*  FULL VIEW */}
      {!showOnlyTotal && (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <p>Product Price</p>
            <p>₹{totalPrice}</p>
          </div>

          <div className="flex justify-between text-red-500">
            <p>Platform Fee</p>
            <p>+ ₹{platformFee}</p>
          </div>

          <div className="flex justify-between">
            <p>Delivery Charges</p>
            <p>
              {deliveryCharges === 0 ? (
                <span className="text-green-600">FREE</span>
              ) : (
                <span className="text-red-500">+ ₹{deliveryCharges}</span>
              )}
            </p>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <p>Promo Discount</p>
              <p>- ₹{discount}</p>
            </div>
          )}

          <hr />
        </div>
      )}

      {/*  ONLY ORDER TOTAL */}
      <div className="flex justify-between text-lg font-bold">
        <p>Order Total</p>
        <p>₹{finalTotal}</p>
      </div>

      {/* DELIVERY */}
      {deliveryCharges === 0 ? (
        <span className="block p-3 mt-4 text-sm text-green-700 bg-green-100 rounded">
          Free Delivery
        </span>
      ) : (
        <span>
          <span className="block p-3 mt-4 text-sm text-red-600 bg-red-100 rounded">
            Delivery Charges Apply
          </span>
          <span className="text-gray-600 font-semibold text-sm p-2">
            Add items ₹{300 - (totalPrice + platformFee)} get to FREE delivery
          </span>
        </span>
      )}

      
    </div>
  );
}

export default ProductBill;
