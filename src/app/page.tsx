import { GameBoard } from "@/components/game-board";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-24">
      <h1 className="text-4xl font-bold mb-8">Yet Another Snake Game</h1>
      <GameBoard />
    </main>
  );
}
