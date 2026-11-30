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
            Unfortunately, this negative sentiment around HHG was then validated
            across its 2 closed playtests in early 2026. According to reputable
            sources, this feedback caused Sony to reset development in June by
            stripping out any live-service components and pivoting to a
            traditional cooperative multiplayer game with a story mode, at a
            much smaller scope.
          </Paragraph>
          <Paragraph>
            Yet, HHG is still on thin ice. Guerrilla apparently have until
            December 2026 to prove that HHG is still worth shipping, or it&#39;s
            cancelled. I predict this happens. Gamers might try a mediocre
            title, but not an uncool one, which is where HHG firmly stands due
            to its art style. Unless Guerrilla revert to the high-fidelity
            graphics the IP is known for, HHG has little chance of finding a
            large enough audience, especially when other spinoffs have proven
            only the mainline titles sell.
          </Paragraph>
          <Paragraph>
            Rumors also suggest a very small team at Guerrilla are working on
            Horizon 3, which is years away. Even if it&#39;s PS6-only, Guerrilla
            should announce it as soon as possible. At the very least,
            confirming a high-fidelity single-player Horizon will retain some of
            the goodwill Guerrilla have mostly lost after wasting years of the PS5
            generation on yet another PS Studios live-service failure.
          </Paragraph>
          <Paragraph marginBottom={8}>
            HFW finished on a cliffhanger that perfectly set up the final
            chapter of a trilogy. That a live-service was chosen over this layup
            really showcases how much mismanagement occurred at Guerrilla
            post-HFW. They&#39;ll now leave a much weaker legacy on PS5 that was
            easily avoidable.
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
