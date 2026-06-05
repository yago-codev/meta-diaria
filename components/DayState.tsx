import Image from "next/image";

type DayStateProps = {
  day: boolean | undefined;
};

export function DayState({ day }: DayStateProps) {
  const stateIcon = {
    true: "/completed-icon.svg",
    false: "/uncompleted-icon.svg",
    undefined: "/ellipse-icon.svg",
  };

  return (
    <div className="flex items-center justify-center h-9 mt-2">
      <Image
        src={stateIcon[String(day) as keyof typeof stateIcon]}
        alt="Ícone representando o estado do hábito para o dia"
        width={24}
        height={24}
      />
    </div>
  );
}
