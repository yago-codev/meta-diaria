import Link from "next/link";

export default function NewHabit() {
  const newHabit = async (formData: FormData) => {
    "use server";

    const habitName = formData.get("habit-name")?.toString().trim();

    if (!habitName) {
      return alert("Por favor, insira um nome para o hábito.");
    }
    // Aqui você pode adicionar a lógica para salvar o novo hábito, por exemplo, em um banco de dados
    console.log("Novo hábito cadastrado:", habitName);
  };

  return (
    <main className="flex flex-col flex-1 items-center mt-26">
      <form
        action={newHabit}
        className="flex flex-col items-center mt-10 w-full lg:max-w-2xl md:max-w-lg"
      >
        <label
          htmlFor="habit-name"
          className="text-3xl font-dosis-sans text-center"
        >
          Novo Hábito
        </label>
        <input
          id="habit-name"
          type="text"
          name="habit-name"
          placeholder="Digite o nome do hábito"
          className="w-1/2 mt-8 px-4 py-2 rounded-md bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="w-1/2 mt-10 text-center mx-auto text-neutral-900 bg-primary font-inter-sans font-medium py-2 rounded-md cursor-pointer hover:brightness-85"
        >
          Cadastrar
        </button>
        <Link
          href="/"
          className="w-1/2 mt-4 text-center mx-auto text-neutral-900 bg-gray-500 font-inter-sans font-medium py-2 rounded-md cursor-pointer hover:brightness-85"
        >
          <button type="reset">Cancelar</button>
        </Link>
      </form>
    </main>
  );
}
