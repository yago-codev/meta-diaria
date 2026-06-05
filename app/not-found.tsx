import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col flex-1 items-center">
      <h1 className="text-3xl text-center font-dosis-sans mt-26">
        Ops... Página Não Encontrada
      </h1>
      <Link
        href="/"
        className="mt-8 bg-primary py-2 px-4 rounded-md text-neutral-900 hover:brightness-85"
      >
        Retornar para a Home
      </Link>
    </main>
  );
}
