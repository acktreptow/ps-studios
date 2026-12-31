import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import daysGone from "../../../../public/images/dev-pages/days-gone.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";
import List from "../../components/List";

export const metadata: Metadata = {
  title: "Bend Studio",
  description:
    "The history and future of Bend Studio, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function BendStudioPage(): JSX.Element {
  return (
    <Container>
      <Title title="Bend Studio" />
      <DeveloperButton developer="Bend" urlPath="https://www.bendstudio.com/" />
      <SubTitle subtitle="History" />
      <Paragraph>
        Founded in 1992, Bend Studio (formerly Blank, Berlyn & Co. and Eidetic)
        are an Oregon-based developer Sony acquired in 2000. While they
        developed a few games beforehand, including 1996&#39;s notorious
        platformer Bubsy 3D on PS1, they&#39;re best known for the Syphon Filter
        IP. This shooter series sold around 6 million units across its PS1, PS2,
        and PSP entries from 1999-2007, to mostly positive critical reception.
      </Paragraph>
      <Paragraph>
        After Syphon Filter, Bend developed spin-off games from IP created at
        other PS studios. These include 2009&#39;s Resistance: Retribution
        (Insomniac) on PSP and 2011&#39;s Uncharted: Golden Abyss (Naughty Dog),
        which is PS Vita&#39;s highest-selling title at around 1.5 million
        units.
      </Paragraph>
      <Paragraph marginBottom={8}>
        It would then be around 8 years before Bend shipped their next title -
        2019&#39;s action-adventure Days Gone on PS4. This original IP is also
        Bend&#39;s most recent game. Though, it was remastered on PS5 in April
        2025. This native PS5 re-release includes resolution and framerate
        upgrades, a new horde mode, and other smaller additions like a PS5
        trophy list.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Despite DG shipping around 7 years ago, we don&#39;t even have a
            name for Bend&#39;s next game due to a very long string of bad luck
            and mismanagement:
          </Paragraph>
          <List>
            <li>
              Bend pitched Days Gone 2, which Sony rejected due to DG&#39;s
              initial reception.
            </li>
            <li>
              A 2020 internal power struggle resulted in DG&#39;s writer and
              creative director leaving.
            </li>
            <li>
              Bend&#39;s new leadership then greenlit a live-service original IP
              (project Mirror Pond).
            </li>
            <li>
              That game was then cancelled in January 2025, likely due to
              Sony&#39;s colder feet for internal live services, post-Concord.
            </li>
          </List>
          <Paragraph>
            Fortunately, even with the 2025 cancellation, it&#39;s rumored that
            Bend&#39;s next game is set to be revealed and released in 2027.
            It&#39;s also not a Days Gone sequel and features co-op elements,
            but isn&#39;t a live-service. Given this info, 2027 seems more
            feasible as Mirror Pond assets could be reused for this potentially
            new IP.
          </Paragraph>
          <Paragraph>
            Regarding DG, much of its criticism comes from those who lost the
            power struggle. Between that, Sony&#39;s increased reluctance in
            live services, DG getting a remaster, and the much more positive
            general consensus around the IP over the years, there&#39;s a better
            chance DG2 is also eventually greenlit. This is especially the case
            if this rumored 2027 title does well, as not only would that ensure
            Bend keep their lights on, but it would make it harder for Sony to
            reject pitches now that Bend are back in a position of strength.
          </Paragraph>
          <Paragraph marginBottom={8}>
            DG2 would now be a PS6 title, though, meaning the PS5 generation has
            still mostly been wasted due to former leadership and Sony&#39;s
            poor live service execution. At the very least, Bend should survive
            closure, which is a better outcome than many thought considering
            they&#39;ve shipped 1 game in 15 years that came with a lot of
            controversy.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={daysGone}
            alt="Days Gone cover art"
            id="days-gone"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="days-gone" className="block text-center mb-8">
            Days Gone Cover Art
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Bend Studio" />
    </Container>
  );
}

export default BendStudioPage;
