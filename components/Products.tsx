import React, { useState } from 'react';

const menu = {
  kulfi: [
    { name: 'Malai', price: 60, image: 'https://www.milkmaid.in/sites/default/files/2024-05/Malai-Kulfi-335x300.jpg' },
    { name: 'Mango', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZGRNb6hUdGTsc5fxwDORmYtJUNS_dU202Q&s' },
    { name: 'Pista', price: 60, image: 'https://uppercrustindia.com/2019/media/postassets/2022/Mar/20/image-20220320132322-5_0.png' },
    { name: 'Chickoo', price: 60, image: 'https://chikooparlour.com/Uploads/ProductMain/chikoo-kulfi-87.jpg' },
    { name: 'Choco Almond', price: 60, image: 'https://i.ytimg.com/vi/R6uY04sJvfI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAu3PjYNPSwtM3C0Qt-u1WorLrJrQ' },
    { name: 'Lychee', price: 60, image: 'https://c.ndtvimg.com/2021-07/pql1bh5_kulfi_625x300_13_July_21.jpg' },
    { name: 'Kesar Pista', price: 60, image: 'https://i.ndtvimg.com/i/2018-03/kulfi_620x350_51521531449.jpg' },
    { name: 'Guava (Peru with Chilli)', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdtcIl5-Bba79P_KDmOnXT_C6S7pZpLN8l8A&s' },
    { name: 'Gulkand', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjA_9bzWOZEyc2gqbhohiS5XdAzwpXg3aT-w&s' },
    { name: 'Sugar Free Malai', price: 60, image: 'https://vps029.manageserver.in/menu/wp-content/uploads/2023/11/kulfi1.jpeg' },
    { name: 'Malai Badam', price: 60, image: 'https://www.shutterstock.com/image-photo/rajwari-rajwadi-sweet-kesar-badam-600nw-606943514.jpg' },
    { name: 'Badam Pista', price: 60, image: 'https://vaya.in/recipes/wp-content/uploads/2018/12/Pista-Kulfi.jpg' },
    { name: 'Casatta', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2SZyaIYDLOUAQ2ShjtLqFJrcJvV9ms-IaQw&s' },
    { name: 'Kaju Draksh', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR303yMyfAjXmwEUbSIOtiywggw_N-AvzYfIQ&s' },
    { name: 'Carrot Halwa', price: 60, image: 'https://images.squarespace-cdn.com/content/v1/5cef7b136434550001a53d10/1560663469039-QUQ23HGIXIRY4QNONOKB/image-asset.jpeg' },
    { name: 'Rabadi Sitafal Kulfi', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPr4RTNdJDGT9WP1PJtEZ4AyqcgbxdRzeH6A&s' },
    { name: 'Rabadi Dry Fruit Kulfi', price: 55, image: 'https://5.imimg.com/data5/SELLER/Default/2024/1/375202042/ZP/KJ/OQ/77774594/dryfruit-rabdi-kulfi.jpeg' },
    { name: 'Rabadi Gulkand Kulfi', price: 45, image: 'https://kannanskitchen.com/wp-content/uploads/2022/05/DSC_8885-1024x683.jpg' },
    { name: 'Rabadi Mango Kulfi', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnYyDZ9pdpxyXsj_l5FQztCX158hrCVZtPtw&s' },
    { name: 'Rabadi Kulfi', price: 38, image: 'https://i.ytimg.com/vi/ken9aEDxhBQ/maxresdefault.jpg' },
    { name: 'Kaju Badam Dry Fruit Mawa Kulfi', price: 35, image: 'https://b.zmtcdn.com/data/dish_photos/08b/a5c48e078f34edbe6932ac929d97508b.png' },
    { name: 'Badam Pista Kesar Mawa Kulfi', price: 30, image: 'https://www.shutterstock.com/image-photo/create-8k-quality-ultra-realistic-260nw-2471944915.jpg' },
    { name: 'Sugar Free Mawa Kulfi', price: 30, image: 'https://i.ytimg.com/vi/5rkB88h_1ig/maxresdefault.jpg' },
    { name: 'Gulkand Mawa Kulfi', price: 25, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwCEVKCVheuK5MKMXZmu8AHyuqZn1yRmSysw&s' },
    { name: 'Mango Mawa Kulfi', price: 25, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG9mY0xDB9eI0ylILaZCE7EVkP7RkHtF4uKw&s' },
    { name: 'Mawa Kulfi', price: 15, image: 'https://www.milkmaid.in/sites/default/files/2024-05/Malai-Kulfi-335x300.jpg' },
  ],
  lassi: [
    { name: 'Malai Lassi', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE5ZjL-RvODJKVWEv8gBUuMH0ZPfNKHeewTQ&s' },
    { name: 'Mango Lassi', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJMNTd6A6qE0KerRc7qY5i6ZJc-QmSxWDa8g&s' },
    { name: 'Strawberry Lassi', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdXQcSep_WpQYyfXDIlwu80qlIwTprBaZeHA&s' },
    { name: 'Gulkand Sangam Lassi', price: 55, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPdN4y8tUQUCBAAQh-BtqAUZILza76w-E01-i-vHiovmqGwLqkq8-DL3ze_sHtPW1AIER3EZSV7qfy2au08XUObkiXtOty923gUXddwgLt5u1p7FSBNWCjI8hWJOX7RdBEaHbwIJiox9Sa/s1600/KhushiWorld_GulkandLassiRecipe.jpg' },
  ],
  naturalIceCream: [
    { name: 'Tender Coconut' }, { name: 'Shahi Gulab' }, { name: 'Irish Coffee' },
    { name: 'Rajbogh' }, { name: 'Red Velvet Cheesecake' }, { name: 'Choco Chip' },
    { name: 'Roasted Almond' }, { name: 'Sugar Free Tender Coconut' }, { name: 'Butterscotch' },
    { name: 'Calcutta Pan' }, { name: 'Jelly Belly' }, { name: 'French Vanilla' },
    { name: 'Oreo' }, { name: 'Crunchy Caramel' }, { name: 'Dark Chocolate Crackle' },
  ],
  seasonal: [
    { name: 'Strawberry' }, { name: 'Sitafal' }, { name: 'Carrot Halwa' },
    { name: 'Black Grapes' }, { name: 'Alphonso Mango' }, { name: 'Jack Fruit' },
    { name: 'Black Jamun' }, { name: 'Musk Melon' }, { name: 'Pineapple' },
    { name: 'Lychee' }, { name: 'Jalebi' }, { name: 'Chickoo' },
    { name: 'Motichur' }, { name: 'Orange' }, { name: 'Thandai' }, { name: 'Gulab Jamun' },
  ],
  specials: [
    { name: 'Kulfi Shake / Naturals Shake' }, { name: 'Falooda' }, { name: 'Rangeela – 4 in 1' },
    { name: 'Malai Pot' }, { name: 'Kesar Pista Pot' }, { name: 'Desi Rabdi Pot' },
    { name: 'Chocolate / Nuts Topping' },
  ],
};

type Product = {
  name: string;
  price?: number;
  image?: string;
};

type Category = keyof typeof menu;

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-48 object-cover"
    />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-orange-900 mb-2 flex-grow">{product.name}</h3>
      <div className="flex justify-between items-center mt-4">
        {product.price ? (
          <p className="text-xl font-semibold text-stone-700">₹{product.price}</p>
        ) : <div />}
        <button className="bg-amber-500 text-orange-900 font-bold py-2 px-4 rounded-full text-sm hover:bg-amber-400 transition-all duration-300 shadow">
          Order Now
        </button>
      </div>
    </div>
  </div>
);

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('kulfi');

  const TABS: { key: Category; label: string }[] = [
    { key: 'kulfi', label: 'Kulfi' },
    { key: 'lassi', label: 'Lassi' },
    { key: 'naturalIceCream', label: 'Natural Ice Cream' },
    { key: 'seasonal', label: 'Seasonal Flavours' },
    { key: 'specials', label: 'Satvik Specials' },
  ];

  return (
    <section id="products" className="py-20 bg-orange-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-orange-900 mb-8 text-center">
          Our Handcrafted Creations
        </h2>

        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-10">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-base md:text-lg font-semibold rounded-full transition-colors duration-300 ${
                activeTab === tab.key
                  ? 'bg-orange-800 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {menu[activeTab].map((product) => (
            <ProductCard key={`${activeTab}-${product.name}`} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-stone-700 bg-white inline-block p-4 rounded-lg shadow-md">
            Available in all flavours — <span className="font-bold">50ml</span> | <span className="font-bold">100ml</span> | <span className="font-bold">500ml</span> | <span className="font-bold">1800ml</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;
