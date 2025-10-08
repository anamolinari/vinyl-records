export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Tame Impala",
    description: "Slow Rush",
    price: 30,
    image: "/assets/img-01.png",
    category: ["Indie", "Alt"],
  },
  {
    id: 2,
    name: "Kid Cudi",
    description: "Indicud",
    price: 25,
    image: "/assets/img-02.png",
    category: ["Hip-Hop"],
  },
  {
    id: 3,
    name: "Haim",
    description: "Something To Tell You",
    price: 20,
    image: "/assets/img-03.png",
    category: ["Indie"],
  },
  {
    id: 4,
    name: "Daft Punk",
    description: "Random Access Memories",
    price: 25,
    image: "/assets/img-04.png",
    category: ["Electronic"],
  },
  {
    id: 5,
    name: "Disclosure",
    description: "Settle",
    price: 35,
    image: "/assets/img-05.png",
    category: ["Electronic"],
  },
  {
    id: 6,
    name: "The XX",
    description: "I See You",
    price: 30,
    image: "/assets/img-06.png",
    category: ["Indie"],
  },
  {
    id: 7,
    name: "The Cure",
    description: "Disintegration",
    price: 25,
    image: "/assets/img-07.png",
    category: ["Post-Punk", "Rock", "Alt"],
  },
  {
    id: 8,
    name: "Jamie XX",
    description: "In Colour",
    price: 25,
    image: "/assets/img-08.png",
    category: ["Electronic"],
  },
  {
    id: 9,
    name: "Radiohead",
    description: "In Rainbows",
    price: 30,
    image: "/assets/img-09.png",
    category: ["Rock", "Alt"],
  },
];
