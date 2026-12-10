'use client'

import { useParams } from "next/navigation";
import { produkSaya } from "@/data/produk";
import Image from "next/image";
import Link from "next/link";

const COLORS = [
  { name: "Hitam", value: "#171717", border: "#171717" },
  { name: "Biru", value: "#1d4ed8", border: "#1d4ed8" },
  { name: "Krem", value: "#d6c4a6", border: "#b39a73" },
] as const;

const ProdukDetail = () => {
  const params = useParams<{ id: string }>();
  const produk = produkSaya.find((item) => item.id === parseInt(params.id));
  if (!produk) {
    return (
      <main className="w-full px-6 py-16 text-center text-black">
        Produk tidak ditemukan.
      </main>
    );
  }

  return (
    <main className="w-full pb-16 text-black">
      <Link
        href="/"
        aria-label="Kembali ke beranda"
        className="mx-4 mt-4 inline-flex rounded-full border border-gray-300 p-3 transition-colors hover:border-black hover:bg-black sm:mx-8"
      >
        <Image
          src="/image/arrow.svg"
          alt=""
          width={20}
          height={20}
          className="transition-[filter] hover:brightness-0 hover:invert"
        />
      </Link>

      <section className="mt-4 px-4 sm:px-8">
        <div className="relative mx-auto h-[420px] w-full max-w-[960px] overflow-hidden rounded-lg bg-white sm:h-[520px]">
          <Image
            src={produk.image}
            alt={produk.title}
            fill
            priority
            sizes="(max-width: 960px) 100vw, 960px"
            className="object-contain"
          />
        </div>
      </section>

      <div className="mt-6 text-center">
        <h1 className="text-2xl font-bold">{produk.title}</h1>

        <div className="mt-6">
          <p className="font-bold">PILIHAN WARNA:</p>
          <div className="mt-3 flex justify-center gap-3">
            {COLORS.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="group relative inline-flex"
              >
                <span
                  aria-label={color.name}
                  className="h-14 w-14 rounded-md border-2 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: color.value, borderColor: color.border }}
                />
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {color.name}
                </span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
};

export default ProdukDetail;
