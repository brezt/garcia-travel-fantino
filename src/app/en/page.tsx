import HomeView from "@/views/HomeView";

// Se regenera como mucho cada minuto (y al momento con el webhook del panel).
export const revalidate = 60;

export default function Home() {
  return <HomeView locale={"en"} />;
}
