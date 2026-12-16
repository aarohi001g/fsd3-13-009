const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Product Image */}
      <div className="aspect-square w-full bg-gray-100 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900 line-clamp-2 mb-2">
            {title}
          </h2>
        </div>

        {/* Price & Rating Footer */}
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-gray-100">
          <span className="text-lg font-bold text-gray-900">
            ${price}
          </span>

          <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md text-sm font-medium">
            <span>★</span>
            <span>{rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;