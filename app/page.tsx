'use client'
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {produkSaya} from "../data/produk";

const ProdukPage = () => {
  const router = useRouter();

    const handleLogout = () => {
        router.push("/login");
    };
  return (
    <main className="w-full pb-16">
      <div className="grid w-full grid-cols-2">
        <div className="relative aspect-square">
          <Image
            src="/image/h1.jpg"
            alt="Nike Basketball"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-square">
          <Image
            src="/image/h2.jpg"
            alt="Nike Model"
            fill
            priority
            sizes="(max-width: 640px) 50vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>
      
      <section className="px-4 pt-8 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {produkSaya.slice(0, 3).map((produk) => (
            <Link key={produk.id} href={`/produk/${produk.id}`} className="text-black">
            <img src={produk.image} alt={produk.title} className="mb-3 aspect-[4/3]
             w-full bg-white object-contain" />
            <h2 className="text-xl font-semibold text-black">{produk.title}</h2>
         </Link>
        ))}
        </div>
      </section>
    </main>
    );
}
export default ProdukPage;    
