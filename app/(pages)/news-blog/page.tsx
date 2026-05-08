import PageHero from "../../components/PageHero";
import NewsBlog from "../../components/NewsBlog";

export default function NewsBlogPage() {
  return (
    <main>
      <PageHero title="Latest industry insights and updates." />
      <NewsBlog />
    </main>
  );
}
