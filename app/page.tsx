import { Header } from "./src/components/header";
import { Wrapper } from "./src/components/wrapper";

export default function Home() {
  return (
    <div className="">
      <header>
        <Header />
      </header>
      <main className="">
        <Wrapper>
          <p>Welcome to the Monopoly app!</p>
        </Wrapper>
      </main>
    </div>
  );
}
