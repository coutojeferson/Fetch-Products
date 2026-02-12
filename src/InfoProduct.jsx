import React from 'react';

const InfoProduct = ({ product }) => {
  return (
    <div>
      <h1>{product.nome}</h1>
      <p>{product.descricao}</p>
      <p>R$ {product.preco}</p>
      {product.fotos.map((foto, index) => (
        <div key={index}>
          <img
            style={{ width: '150px', height: '150px' }}
            src={foto.src}
            alt={foto.titulo}
          />
        </div>
      ))}
      {product && (
        <p>Produto {product.vendido === 'true' ? 'vendido' : 'à venda'}</p>
      )}
    </div>
  );
};

export default InfoProduct;
