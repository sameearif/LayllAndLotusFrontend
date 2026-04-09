import Image from "next/image";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop",
    alt: "Sun-drenched terrace overlooking the Mediterranean",
  },
  {
    src: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&auto=format&fit=crop",
    alt: "Straw boater hat and summer accessories",
  },
  {
    src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800&auto=format&fit=crop",
    alt: "Cream and sand coloured clothing on rail",
  },
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
    alt: "Golden sunset over rugged coastal cliffs",
  },
];

export function GalleryGrid() {
  return (
    <section className="pb-20 md:pb-32 px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {IMAGES.map((img, i) => (
          <div
            key={img.src}
            className={`aspect-square overflow-hidden ${i % 2 === 1 ? "mt-6 md:mt-8" : ""}`}
            style={{ borderRadius: "4px" }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={500}
              height={500}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
