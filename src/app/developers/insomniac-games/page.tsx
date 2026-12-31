import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import insomniacPortfolio from "../../../../public/images/dev-pages/insomniac-portfolio.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Insomniac Games",
  description:
    "The history and future of Insomniac Games, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function InsomniacGamesPage(): JSX.Element {
  return (
    <Container>
      <Title title="Insomniac Games" />
      <DeveloperButton
        developer="Insomniac"
        urlPath="https://insomniac.games/"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        Founded in 1994, Insomniac Games are a California-based studio that were
        already developing PlayStation exclusives as a second-party developer
        decades before Sony acquired them in 2019. Examples include the Spyro
        the Dragon and Resistance trilogies on PS1 and PS3 respectively, as well
        as over 10 Ratchet & Clank titles across PS2-PS4.
      </Paragraph>
      <Paragraph>
        Unfortunately, by the early 2010s, Insomniac were over a decade removed
        from their last Spyro title, Resistance had been overshadowed by Call of
        Duty (as most FPS IPs were), and the nearly annual R&C titles were
        experiencing declining sales (from 3-4 million on PS2, to under 1
        million at the end of PS3) due to IP fatigue from the volume of entries.
        This downward trajectory caused Insomniac to adopt a spreadshot
        approach, developing games for a variety of publishers and platforms.
        The most notable titles from this branching out were 2013&#39;s Fuse for
        EA, 2014&#39;s Sunset Overdrive for Xbox, and 2016&#39;s Edge of Nowhere
        for Oculus VR. These titles were even worse commercial failures.
      </Paragraph>
      <Paragraph marginBottom={8}>
        Fortunately, Insomniac still continued working with Sony, and
        coincidentally, it was back home where they found solid ground again,
        specifically on PS4. In 2016 (and 3 years since the last release),
        Insomniac shipped a remake of the first R&C to a similarly great
        critical reception, but more importantly, it became the highest-selling
        entry at 7 million copies sold. Insomniac then released Marvel&#39;s
        Spider-Man on PS4 in 2018, which not only became their highest-selling
        game ever at 23 million units, but also the highest-selling
        Sony-published PS4 title. With this unprecedented success, it&#39;s no
        surprise that Sony finally acquired Insomniac just a year later to start
        work on their many PS5 games.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Considering Insomniac&#39;s output in previous generations, it&#39;s
            no surprise that they shipped 5 PS5 games, which is by far the most
            of any PS Studio (excluding San Diego Studio&#39;s yearly MLB
            titles). Furthermore, the first 4 were critical and commercial hits,
            3 of which were also new experiences. However, Insomniac&#39;s
            latest title, Marvel&#39;s Wolverine, couldn&#39;t maintain this
            success.
          </Paragraph>
          <Paragraph>
            Unfortunately, Wolverine had a troubled development that included a
            2-year delay, the loss of its original directors, as well as the
            infamous Insomniac leak that made development builds playable. These
            issues help explain why Wolverine only received a 75 on Metacritic,
            compared to the 85-90 scored by other Insomniac PS5 titles, which
            helped significantly slow its sales trajectory. For example, it took
            Wolverine 50 days to sell 2.4 million copies, which is less than the
            2.5 million sold by Spider-Man 2 in 1 day.
          </Paragraph>
          <Paragraph>
            Yet, even with Wolverine&#39;s mediocre critical and commercial
            performance, with 4 other great games previously released on PS5,
            Insomniac have still more than pulled their weight in a generation
            where PS Studios are primarily known for too few releases due to
            PlayStation&#39;s failed live-service execution. After all, there
            are many similarly-sized PS Studios out there like Naughty Dog and
            Guerrilla Games who still haven&#39;t debuted 1 new PS5 title.
          </Paragraph>
          <Paragraph marginBottom={8}>
            By simply being there for gamers with consistent releases,
            they&#39;ve been the most important and arguably best PS Studios
            developer of the PS5 era. Furthermore, there&#39;s a good chance
            that Insomniac still aren&#39;t done. Despite Spider-Man: Miles
            Morales also coming to PS4, its ability to ship PS5 consoles as a
            launch title was still strong, which isn&#39;t surprising as
            Insomniac&#39;s greatest successes in their 30+ year history were
            with the Spider-Man IP. Following this blueprint with the rumored
            Venom spinoff for PS5/6 therefore makes sense.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={insomniacPortfolio}
            alt="Insomniac's PS5 portfolio"
            id="insomniac-portfolio"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label
            htmlFor="insomniac-portfolio"
            className="block text-center mb-8"
          >
            Insomniac&#39;s PS5 Portfolio
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Insomniac Games" />
    </Container>
  );
}

export default InsomniacGamesPage;
