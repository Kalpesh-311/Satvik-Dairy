
import React from 'react';

const images = [
  "https://bsmedia.business-standard.com/_media/bs/img/article/2020-05/15/full/1589565650-1045.jpg?im=FeatureCrop,size=(826,465)",
  "https://m.thewire.in/sortd-service/imaginary/v22-01/webp/medium/high?url=dGhld2lyZS1pbi1wcm9kLXNvcnRkL21lZGlhZWFmYjNkOTAtNGM5NC0xMWYwLWI3ZWItZDVlNzI1YWU1NzYzLmpwZw==",
  "https://media.istockphoto.com/id/1321292301/photo/gir-cows-feeding-green-grass-in-a-dairy-farm-in-india.jpg?s=612x612&w=0&k=20&c=IfMcWUYkd2hd04jz6DhnMTnn4rHZjJkTPRTRtffY1hA=",
  "https://www.shutterstock.com/image-photo/cattle-shed-rural-india-600nw-1055548175.jpg",
  "https://highlandfarms.in/cdn/shop/articles/Desi_Cow_Blog_Image.png?v=1748434207",
  "https://media.istockphoto.com/id/1406721545/photo/baby-calf-drinking-mothers-milk-white-calf-drinking-milk-from-mother-cow-udder-in-stable-at.jpg?s=612x612&w=0&k=20&c=BA5Z-_3-_X1P_aaBZa-UqoKJtB3e4kM8umuqstwz8Gk=",
  "https://melissaknorris.com/wp-content/uploads/2022/10/Hand-Milking-Cow_MKN.jpg",
  "https://media.newindianexpress.com/TNIE%2Fimport%2F2012%2F10%2F19%2F1%2Foriginal%2Fcow.jpg?w=480&auto=format%2Ccompress&fit=max",
];

const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-orange-900 mb-12">Moments of Delight</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md">
              <img 
                src={src} 
                alt={`Satvik Dairy delight ${index + 1}`} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
