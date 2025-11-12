import {
  NavLink,
  Product,
  AboutItem,
  ContactItem,
  Testimonial,
  GalleryImage,
} from "./types";

export const WHATSAPP_NUMBER = "628978796232";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV_LINKS: NavLink[] = [
  { href: "#home", label: "Beranda" },
  { href: "#products", label: "Produk" },
  { href: "#about", label: "Tentang" },
  { href: "#gallery", label: "Galeri" },
  { href: "#testimonials", label: "Testimoni" },
  { href: "#location", label: "Lokasi" },
  { href: "#contact", label: "Kontak" },
];

export const PRODUCTS: Product[] = [
  {
    icon: "🌶️",
    title: "Sambal Cumi Pedas",
    description:
      "Sambal cumi dengan tingkat kepedasan sedang, cocok untuk pemula yang ingin menikmati kelezatan sambal cumi.",
    price: "Rp 35.000",
  },
  {
    icon: "🔥",
    title: "Sambal Cumi Extra Pedas",
    description:
      "Untuk pecinta pedas sejati! Dijamin bikin ketagihan dengan sensasi pedas yang menggigit dan cumi yang empuk.",
    price: "Rp 38.000",
  },
  {
    icon: "🦑",
    title: "Sambal Cumi Original",
    description:
      "Resep rahasia keluarga dengan rasa autentik yang telah dipercaya turun temurun.",
    price: "Rp 35.000",
  },
  {
    icon: "✨",
    title: "Sambal Cumi Spesial",
    description:
      "Kombinasi sempurna rempah pilihan dengan cumi segar berkualitas tinggi. Best seller kami!",
    price: "Rp 40.000",
  },
];

export const ABOUT_ITEMS: AboutItem[] = [
  {
    icon: "🦑",
    title: "Cumi Segar",
    description:
      "Kami hanya menggunakan cumi segar pilihan yang diproses dengan standar kebersihan tinggi untuk menjamin kualitas terbaik.",
  },
  {
    icon: "🌶️",
    title: "Resep Turun Temurun",
    description:
      "Dibuat dengan resep rahasia keluarga yang telah dipercaya selama puluhan tahun, menghasilkan rasa yang autentik.",
  },
  {
    icon: "✨",
    title: "Kualitas Premium",
    description:
      "Setiap toples dibuat dengan penuh cinta dan kehati-hatian. Higienitas terjamin dengan kemasan yang aman.",
  },
  {
    icon: "❤️",
    title: "Kepuasan Pelanggan",
    description:
      "Ribuan pelanggan telah mempercayai Dapur Allu. Testimoni positif membuktikan kualitas produk kami.",
  },
];

// 1. Impor gambar Anda dengan nama variabel yang BEDA
//    dan path file yang BENAR
import produk1 from "./assets/produkcr1.png";
import produk2 from "./assets/produkcr2.png";
import produk3 from "./assets/cumi1.png";
import produk4 from "./assets/cumi2.png";
import produk5 from "./assets/cumi3.jpeg";
import produk6 from "./assets/cumi5.png";
import produk7 from "./assets/cumi4.png";
import produk8 from "./assets/cumi6.png";
import produk9 from "./assets/cumi7.png";
import testimonial from "./assets/dapurallulogo.png";

// 2. Gunakan variabel itu di dalam 'src' (TANPA TANDA PETIK)
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: produk3,
    alt: "Sambal cumi dalam toples kaca",
  },
  {
    src: produk4,
    alt: "Proses memasak sambal dengan bahan-bahan segar",
  },
  {
    src: produk5,
    alt: "Proses memasak sambal dengan bahan-bahan segar",
  },
  {
    src: produk6,
    alt: "Cumi segar sebagai bahan utama",
  },
  {
    src: produk7,
    alt: "Berbagai macam rempah dan cabai",
  },
  {
    src: produk8,
    alt: "Toples sambal yang siap dikemas",
  },
  {
    src: produk9,
    alt: "Sambal cumi disajikan dengan nasi hangat",
  },
  {
    src: produk2,
    alt: "Sambal cumi disajikan dengan nasi hangat",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    avatar: testimonial,
    name: "Budi Santoso",
    title: "Pecinta Pedas",
    rating: 5,
    quote:
      "Sambal cumi extra pedasnya benar-benar juara! Pedasnya nendang, cuminya empuk, dan bumbunya meresap sempurna. Pasti order lagi!",
  },
  {
    avatar: testimonial,
    name: "Siti Aminah",
    title: "Ibu Rumah Tangga",
    rating: 5,
    quote:
      "Praktis banget buat stok lauk di rumah. Anak-anak dan suami suka yang varian original, rasanya pas. Kualitasnya top!",
  },
  {
    avatar: testimonial,
    name: "Andi Wijaya",
    title: "Anak Kost",
    rating: 4,
    quote:
      "Penyelamat di tanggal tua! Makan sama nasi hangat aja udah nikmat banget. Varian spesialnya worth it rasanya.",
  },
];

export const LOCATION_INFO = {
  address:
    "Gg. Popaye No.59, RT.004/RW.003, Pekayon Jaya, Kec. Bekasi Sel., Kota Bks, Jawa Barat 17148",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d991.5203051270993!2d106.9811471755363!3d-6.25302910631257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698c4acb46b80b%3A0x2f0f2562ac75f265!2sAllea.Net!5e0!3m2!1sen!2sid!4v1762916803351!5m2!1sen!2sid",
};

export const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: "📱",
    title: "WhatsApp",
    value: "+62 897-8795-232",
  },
  {
    icon: "📧",
    title: "Email",
    value: "order@dapurallu.com",
  },
  {
    icon: "📍",
    title: "Lokasi",
    value: "Bekasi, Jawa Barat",
  },
  {
    icon: "🛒",
    title: "Marketplace",
    value: "Shopee & Tokopedia",
  },
];
