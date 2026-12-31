import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import sarosConceptArt from "../../../../public/images/dev-pages/saros-concept-art.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Housemarque",
  description:
    "The history and future of Housemarque, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function HousemarquePage(): JSX.Element {
  return (
    <Container>
      <Title title="Housemarque" />
      <DeveloperButton
        developer="Housemarque"
        urlPath="https://housemarque.com/"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        In 1995, Bloodhouse and Terramarque (Finland&#39;s first commercial
        developers) merged together to form Housemarque, making them the oldest
        active developer in Finland. Prior to PS5, Housemarque were primarily
        known for critically acclaimed arcade shooters like Super Stardust and
        Resogun. Most of their games in the 30+ year history were also
        exclusively on PlayStation, with their last multiplatform title being
        2011&#39;s Outland for PS3, Xbox 360, and PC.
      </Paragraph>
      <Paragraph>
        In 2017, Housemarque decreed &#39;arcade is dead&#39; after the poor
        commercial performance of their PS4 titles, despite continued critical
        acclaim, and moved away from typical arcade titles. This was first
        realized with 2021&#39;s Returnal on PS5, which kept the
        roguelike/arcade DNA for its gameplay, but moved to third-person, with
        far more emphasis on story and production value. This pivot gave
        Returnal more mainstream appeal, resulting in it becoming
        Housemarque&#39;s fastest-selling game at 560,000 copies in 3 months,
        and later surpassing 1 million units.
      </Paragraph>
      <Paragraph marginBottom={8}>
        Due to this improved commercial success, it&#39;s unsurprising that Sony
        acquired Housemarque shortly after while they continued to support
        Returnal with a PC port, a co-op mode, and a PS5 Pro patch. Housemarque
        then announced Saros as a spiritual sequel to Returnal in 2025, before
        shipping it in 2026 to a surprising reception.
      </Paragraph>
      <ImageSection flexOnMdScreens={true}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            While Returnal is a roguelike, Saros is a roguelite, and this pivot
            to more permanent progression between runs was the marketing focal
            point. In theory, a more approachable Returnal (which many found too
            hard) should&#39;ve furthered its mainstream appeal. After all,
            that&#39;s why Saros&#39;s &#39;Come Back Stronger&#39; mantra was
            plastered all over its marketing.
          </Paragraph>
          <Paragraph>
            However, Saros&#39;s sales trajectory is surprisingly slower than
            Returnal&#39;s, despite launching on a much larger PS5 install base.
            For example, while Returnal sold 500k copies in less than 3 months,
            it took Saros 5-6 months to achieve this milestone.
          </Paragraph>
          <Paragraph>
            Critically, Saros performed as well as Returnal on Metacritic. Yet,
            in another surprising outcome, consensus among general gamers was
            that the amount of permanent progression and gameplay modifiers was
            a little too much of an overcorrection, resulting in Saros losing
            some of Returnal&#39;s magic that stuck long after players put it
            down.
          </Paragraph>
          <Paragraph>
            Despite slightly unfavorable comparisons though, Saros&#39;s
            critical acclaim was still in line with the best of
            Housemarque&#39;s arcade era, and it surpassed those titles in sales
            too. Most importantly, they&#39;ve successfully reinvented
            themselves with these 2 titles during Sony&#39;s live-service push,
            making Housemarque easily one of the bright spots for PS Studios
            this PS5 generation.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Housemarque are likely done on PS5 aside from Saros&#39;s
            post-launch content like new modes and features, which Sony hope
            attracts new players. Yet, even if this doesn&#39;t happen in
            numbers that bring sales more in line with Returnal&#39;s,
            Housemarque are still in an excellent position to reach greater
            heights on PS6. Especially if they find that perfect middle ground
            between Returnal and Saros for difficulty and progression.
          </Paragraph>
        </div>
        <div>
          <Image
            src={sarosConceptArt}
            alt="Saros concept art"
            id="saros-concept-art"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="saros-concept-art" className="block text-center mb-8">
            Saros Concept Art
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Housemarque" />
    </Container>
  );
}

export default HousemarquePage;
