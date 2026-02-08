import React from 'react';
import CustomButton from './CustomButton';
import InfoProduct from './InfoProduct';
import Loading from './Loading';

const produtos = ['notebook', 'smartphone', 'tablet'];

const App = () => {
  const [products, setProducts] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleFetchProducts = async (productName) => {
    try {
      setIsLoading(true);

      const response = await fetch(
        `https://ranekapi.origamid.dev/json/api/produto/${productName}`,
      );

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '12px' }}>
        {produtos.map((produto, index) => (
          <CustomButton
            key={index}
            title={produto}
            handleClick={() => handleFetchProducts(produto)}
          />
        ))}
      </div>
      {isLoading && <Loading />}
      {!isLoading && products && <InfoProduct product={products} />}
    </div>
  );
};

export default App;
