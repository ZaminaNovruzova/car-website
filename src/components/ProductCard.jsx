const ProductCard = ({ data }) => {
  return (
    <div  className="productCard">
      <div className="cardImage">
        <img src={data.img} alt={data.name} />
      </div>
      <div className="info">
        <h2>{data.name}</h2>
        <span>{data.year}</span>
        <span>{data.price}</span>
        <span>{data.vol}</span>
        <span>{data.run}</span>
      </div>
    </div>
  );
};

export default ProductCard;
