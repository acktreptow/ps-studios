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
            While Haven had stopped mentioning Fairgames (it dropped the $ at
            some point before 2025 and was potentially rebranded again to Break
            In), the studio still had many NDA&#39;d external playtests to gauge
            how it was coming along. After all, despite the negative reception,
            it was hard for the public to really take anything of substance away
            from the CG announcement trailer.
          </Paragraph>
          <Paragraph>
            Unfortunately, according to various exposés, Fairgames playtests
            only furthered negative sentiments, which now included gameplay
            issues. This led to at least 1 internal delay, Raymond abruptly
            leaving Haven in May 2025 (even staff weren&#39;t told why), and the
            creative director leaving in September 2025, while staff grew
            increasingly concerned about the lack of progress.
          </Paragraph>
          <Paragraph>
            Between the delay, Raymond/CD leaving, poor playtests, Sony&#39;s
            colder feet in live services post-Concord, it being Haven&#39;s
            debut title, and already negative consumer opinion, Fairgames had no
            chance to succeed. So, in November 2026, Sony finally did the
            inevitable and cancelled it.
          </Paragraph>
          <Paragraph>
            Now going into 2027, Haven are a far cry from the studio Sony
            envisioned when they were acquired. Yet surprisingly, Haven&#39;s
            future has never seemed brighter, as they&#39;re now transitioning
            into a support studio for other PS Studios, with no layoffs taking
            place.
          </Paragraph>
          <Paragraph>
            This is the best-case scenario. Haven&#39;s short, yet tumultuous
            history as a PS Studio has made it impossible for any new project to
            get a fair shake from the PS5 base in the short-term. This makes
            Haven much more suited to a support capacity right now, where
            they&#39;re out of the public eye.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Bungie&#39;s Marathon would be a great place for Haven to support
            via their online expertise. Not only does it need lots of resources
            as it ships more PvE-focused modes, but Bungie&#39;s recommitment to
            Destiny 2 (which Haven could also support) means not all of Bungie
            can focus on it. Furthermore, if Marathon&#39;s critical acclaim is
            eventually matched by a larger audience, even as support, Haven will
            achieve more success than they ever would&#39;ve with Fairgames.
            Hopefully, a scenario like this happens so Haven can leave a
            somewhat positive legacy on PS5.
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
