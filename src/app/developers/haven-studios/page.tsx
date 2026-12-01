import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import jadeRaymond from "../../../../public/images/dev-pages/jade-raymond.png";
import fairGames from "../../../../public/images/dev-pages/fairgames.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Haven Studios",
  description:
    "The history and future of Haven Studios, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function HavenStudiosPage(): JSX.Element {
  return (
    <Container>
      <Title title="Haven Studios" />
      <DeveloperButton developer="Haven" urlPath="https://havenstudios.com/" />
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="History" />
          <Paragraph>
            Haven Studios are a Montreal-based developer founded by Jade
            Raymond, a co-creator of Assassin&#39;s Creed. Raymond was at Google
            beforehand, but left in early 2021 once they abandoned their
            cloud-based gaming service, Stadia. As a big name in the industry,
            Raymond was able to found Haven only a month later with investment
            from Sony, who then acquired the studio outright in 2022.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Haven then announced their debut title, Fairgame$, a live-service
            competitive heist shooter for PS5/PC, shortly after in May 2023.
            Unfortunately, this CG announcement trailer was negatively received,
            which likely played a part in Haven remaining silent for around 3.5
            years. However, information from trusted leakers still came out to
            paint an incredibly negative picture of both the game and studio
            that resulted in some inevitable outcomes.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={jadeRaymond}
            alt="Picture of Jade Raymond"
            id="jade-raymond"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-sm"
          />
          <label
            htmlFor="jade-raymond"
            className="block text-center mb-8 lg:ml-5"
          >
            Haven Studios Founder Jade Raymond
          </label>
        </div>
      </ImageSection>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            In February 2025, an exposé reported that Fairgames (it&#39;s now
            dropped the $) was internally delayed from Fall 2025 to Spring 2026.
            Then in May 2025, Sony announced that Raymond left Haven without
            saying why, and even Haven staff weren&#39;t told. However, Raymond
            exited only a few weeks after an NDA&#39;d external playtest was
            poorly received.
          </Paragraph>
          <Paragraph>
            The most recent update arrived in September 2025, when the creative
            director also left. Again, likely another high-profile departure
            following Fairgames&#39;s poor playtest feedback, which reportedly
            concerned staff about its progress. It&#39;s now also well past
            spring 2026 and Fairgames hasn&#39;t even been mentioned again, let
            alone released.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Between the delay, Raymond/the CD leaving, poor playtests,
            Sony&#39;s colder feet in live services post-Concord, Fairgames
            being Haven&#39;s debut title, and already negative consumer
            opinion, it&#39;s hard not to be extremely pessimistic. At this
            point, it&#39;s far more likely Haven close than Fairgames achieving
            critical or commercial success.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={fairGames}
            alt="Fairgames CGI trailer thumbnail"
            width={500}
            height={500}
            id="fairgames"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="fairgames" className="block text-center mb-8">
            Fairgames Only Has A CGI Trailer
          </label>
        </div>
      </ImageSection>
    </Container>
  );
}

export default HavenStudiosPage;
