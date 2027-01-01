import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import astroBot from "../../../../public/images/dev-pages/astro-bot.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Team Asobi",
  description:
    "The history and future of Team Asobi, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function TeamAsobiPage(): JSX.Element {
  return (
    <Container>
      <Title title="Team Asobi" />
      <DeveloperButton developer="Asobi" urlPath="https://www.teamasobi.com/" />
      <SubTitle subtitle="History" />
      <Paragraph>
        Team Asobi are a Tokyo-based developer that formed in 2012, within
        another PS Studio called Japan Studio. They then became their own
        independent PS Studio when JS closed in 2021. With a small headcount of
        around 65, Asobi primarily develop smaller games that showcase new
        PlayStation hardware, like 2013&#39;s The PlayRoom for DualShock 4 and
        2018&#39;s Astro Bot Rescue Mission for PSVR.
      </Paragraph>
      <Paragraph>
        So far, Asobi have released 2 PS5 games. 2020&#39;s Astro&#39;s Playroom
        was a free, pre-installed PS5 launch title with gameplay showcasing new
        PS5 features like haptic feedback. Even after 6 years, it&#39;s still
        one of the best uses of the DualSense. The game&#39;s very positive
        reception is also a big reason why Asobi survived Japan Studio&#39;s
        closure.
      </Paragraph>
      <Paragraph marginBottom={8}>
        Asobi&#39;s next game, Astro Bot, was a more traditional title, as it
        wasn&#39;t developed around showcasing new PlayStation hardware. It
        launched in September 2024, with a near 4-year development cycle
        resulting in it being Asobi&#39;s biggest game to date. Most importantly
        though, it led to monumental critical and commercial success that no one
        saw coming.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Critically, Astro Bot achieved a 94 on Metacritic, making it the
            highest-rated game of 2024 and tying GoW: Ragnarök as the
            highest-rated first-party PS5 game. Astro Bot is also the most
            awarded platformer ever and won Game of the Year at the 2024 Game
            Awards.
          </Paragraph>
          <Paragraph>
            Commercially, Astro Bot has sold around 4.9 million copies and
            continues to be an evergreen seller over 2 years after launch.
            It&#39;s also part of PS5 bundles, is the first title to have
            multiple themed DualSenses, and has received many free DLCs.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Considering its relatively small, $50-$100 million budget, Astro Bot
            has made over $200 million in profit. So whatever Asobi want to do
            next, Sony are unlikely to say no. Though, I predict Asobi will
            either stick to Astro Bot&#39;s blueprint and release a worthy
            sequel at the end of PS5&#39;s lifecycle, or go back to their roots
            and ship a PS6 launch title that uses Astro to showcase new hardware
            features. This would be especially interesting considering the
            rumored PS6 handheld variant. Either way, a new Asobi game is likely
            coming at the end of 2027/early 2028.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={astroBot}
            alt="Team Asobi with their mascot Astro Bot"
            id="astro-bot"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="astro-bot" className="block text-center mb-8">
            Team Asobi With Mascot Astro Bot
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Team Asobi" />
    </Container>
  );
}

export default TeamAsobiPage;
