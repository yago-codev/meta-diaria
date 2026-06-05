import Image from "next/image";
import Link from "next/link";
import { DayState } from "@/components/DayState";

export default function Home() {
  const habits = {
    "beber água": {
      "2026-06-06": true,
      "2026-06-05": false,
      "2026-06-04": true,
    },
    "estudar programação": {
      "2026-06-06": false,
      "2026-06-05": true,
      "2026-06-04": true,
    },
  };

  const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
  const today = new Date();
  const todayWeekDay = today.getDay();
  const sortedWeekDays = weekDays
    .slice(todayWeekDay + 1)
    .concat(weekDays.slice(0, todayWeekDay + 1));

  return (
    <main className="flex flex-col flex-1 items-center">
      {habits === null ||
        (Object.keys(habits).length === 0 && (
          <p className="text-3xl text-center font-dosis-sans mt-26">
            você não tem hábitos cadastrados
          </p>
        ))}
      {Object.entries(habits).map(([habit, habitStreak]) => (
        <div
          key={habit}
          className="flex flex-col mt-26 w-full lg:max-w-2xl md:max-w-lg"
        >
          <div className="flex items-center justify-between">
            <h2>{habit}</h2>
            <button
              type="button"
              className="cursor-pointer hover:brightness-85"
            >
              <Image
                src="/trash.svg"
                alt="Imagem de um ícone de lixeira para deletar o hábito"
                width={24}
                height={24}
              />
            </button>
          </div>
          <div className="grid grid-cols-7 bg-neutral-800 rounded-md p-3 mt-2">
            {sortedWeekDays.map((day) => (
              <div
                key={day}
                className="flex flex-col text-center last:font-bold"
              >
                <span>{day}</span>
                <div>
                  <DayState
                    day={
                      habitStreak[
                        Object.keys(habitStreak).find(
                          (date) =>
                            new Date(date).getDay() === weekDays.indexOf(day),
                        ) as keyof typeof habitStreak
                      ]
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Link
        href="novo-habito"
        className="fixed text-center bottom-10 w-1/3 mx-auto text-neutral-900 bg-primary font-inter-sans font-medium py-2 rounded-md hover:brightness-85"
      >
        Novo Hábito
      </Link>
    </main>
  );
}
