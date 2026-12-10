'use client'
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {produkSaya} from "../../data/produk";

const ProdukPage = () => {
  const router = useRouter();

    const handleLogout = () => {
        router.push("/login");
    };
  return (
    <main className="w-full pt-4 pb-16">
      <div className="grid w-full grid-cols-2">
        <div className="relative aspect-square">
          <Image
            src="/image/nike basket ball.webp"
            alt="Nike Basketball"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-square">
          <Image
            src="/image/nike model.webp"
            alt="Nike Model"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 px-6 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {produkSaya.map((produk) => (
            <Link key={produk.id} href={`/produk/${produk.id}`} className="text-black">
            <img src={produk.image} alt={produk.title} className="mb-3 aspect-square
             w-full object-cover" />
            <h2 className="text-xl font-semibold text-black">{produk.title}</h2>
         </Link>
        ))}
        </div>
    </main>
    );
}
export default ProdukPage;    
