import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import huntersGathering from "../../../../public/images/dev-pages/hunters-gathering.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Guerrilla Games",
  description:
    "The history and future of Guerrilla Games, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function GuerrillaGamesPage(): JSX.Element {
  return (
    <Container>
      <Title title="Guerrilla Games" />
      <DeveloperButton
        developer="Guerrilla"
        urlPath="https://www.guerrilla-games.com/"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        Founded in 2000, Guerrilla Games were initially known for their FPS
        Killzone IP. The first Killzone shipped in 2004 for PS2, just 2 months
        after their debut title Shellshock: Nam &#39;67 for PS2, Xbox, and PC.
        Shellshock was also Guerrilla&#39;s only multiplatform game, as Sony
        acquired the Amsterdam studio just 1 year later, making them one of the
        oldest PlayStation developers.
      </Paragraph>
      <Paragraph>
        Guerrilla then made 4 more Killzone titles across PSP, PS3, and PS4,
        before pivoting to the action RPG Horizon IP they&#39;re now most known
        for, with 2017&#39;s Horizon Zero Dawn for PS4. This pivot was
        immediately successful - HZD&#39;s 24+ million copies sold is roughly 3x
        more than the entire Killzone IP combined. HZD&#39;s Metacritic is also
        higher than every Killzone except Killzone 2.
      </Paragraph>
      <Paragraph>
        On PS5, Guerrilla have only released Horizon Forbidden West in 2022.
        This direct sequel to HZD quickly sold 10+ million copies as it also
        came to PS4, though its well-received Burning Shores DLC in 2023 was PS5
        exclusive. Guerrilla also supported 2023&#39;s VR action-adventure
        Horizon Call of the Mountain and 2024&#39;s HZD remaster, which were
        primarily developed by PS Studios Firesprite and Nixxes respectively.
        Finally, Guerrilla worked with Studio Gobo on 2024&#39;s Lego Horizon
        Adventures, but as Gobo aren&#39;t a PS Studio, LHA is included on this
        page. Unfortunately, these VR and Lego spinoffs received mediocre
        critical reception and sold very poorly.
      </Paragraph>
      <Paragraph marginBottom={8}>
        Outside of these collaborations, Guerrilla stayed silent until 2026,
        when they announced Horizon Hunters Gathering. This (then live-service)
        co-op title now faces an uphill battle to win over the hardcore PS5 base
        that was expecting Horizon 3.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            The initial response to HHG was extremely negative, with particular
            criticism for its cartoony art style. If anything, Horizon Steel
            Frontiers (the NCSoft-developed MMO for PC/phones) looks more like
            the live-service expected from Guerrilla, whereas HHG looks like the
            phone title.
          </Paragraph>
          <Paragraph>
            Fortunately, sentiment around HHG&#39;s gameplay and presentation
            was mostly positive across its 2 closed playtests, which needed to
            happen. Otherwise, the hardcore base wouldn&#39;t just fail to
            evangelize HHG, they&#39;d crucify its reputation like they did
            Concord. HHG would then have little chance to connect with the more
            casual live-service PS5 audience who might try an okay game, but not
            an uncool one. However, this is only a positive start that needs to
            continue.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Rumors suggest Guerrilla are also working on Horizon 3. Even if
            it&#39;s a cross-gen PS6 title that&#39;s years away, Guerrilla
            should announce it. At the very least, confirming a high-fidelity
            singleplayer Horizon will take some heat off yet another
            live-service from a premier PS Studio.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={huntersGathering}
            alt="Horizon Hunters Gathering key art"
            id="hunters-gathering"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="hunters-gathering" className="block text-center mb-8">
            Hunters Gathering Cartoony Art Style
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Guerrilla Games" />
    </Container>
  );
}

export default GuerrillaGamesPage;
