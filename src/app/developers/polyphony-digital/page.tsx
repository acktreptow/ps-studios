import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import kazunoriYamauchi from "../../../../public/images/dev-pages/kazunori-yamauchi.png";
import gt7PSVR2 from "../../../../public/images/dev-pages/gt7-psvr2.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Polyphony Digital",
  description:
    "The history and future of Polyphony Digital, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function PolyphonyDigitalPage(): JSX.Element {
  return (
    <Container>
      <Title title="Polyphony Digital" />
      <DeveloperButton
        developer="Polyphony"
        urlPath="https://www.polyphony.co.jp/"
      />
      <ImageSection flexOnMdScreens={true}>
        <div>
          <SubTitle subtitle="History" />
          <Paragraph>
            Created internally by auteur Kazunori Yamauchi in 1998, Polyphony
            Digital (formerly Polys Entertainment) are a Tokyo-based studio that
            began with PS1&#39;s cartoony Motor Toon Grand Prix kart racing
            series. They then moved on to develop PlayStation&#39;s best-selling
            IP, the Gran Turismo simulation racing series, which has sold over
            100 million units across its 14 entries.
          </Paragraph>
          <Paragraph marginBottom={8}>
            At least 1 mainline GT title has shipped on every PlayStation
            console, plus 1 entry on PSP (0 on PS Vita). For PS5, that&#39;s
            2022&#39;s critically and commercially acclaimed Gran Turismo 7,
            which is not only seen as the superior competitor to Xbox&#39;s (now
            on ice) Forza Motorsport, but is also viewed as a premier PSVR2
            experience. GT7 has sold around 13 million copies, with over 1
            million units sold in 2026 alone, 4 years after launch.
          </Paragraph>
        </div>
        <div>
          <Image
            src={kazunoriYamauchi}
            alt="Polyphony Digital founder Kazunori Yamauchi"
            id="kazunori-yamauchi"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-sm"
          />
          <label
            htmlFor="kazunori-yamauchi"
            className="block text-center mb-8 md:ml-5"
          >
            Polyphony Founder Kazunori Yamauchi
          </label>
        </div>
      </ImageSection>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Currently, it takes around 4-5 years for Polyphony to develop a new
            GT, so I predict GT8 ships in 2027, especially as this coincides
            with the IP&#39;s 30th anniversary. GT8 will also almost certainly
            skip PS4, but considering the long-tail sales of GT7, in part
            because it was the first cross-gen entry, there&#39;s a good chance
            GT8 launches simultaneously on PS6. At the very least though, GT8
            should push PS5 Pro&#39;s hardware much further than GT7. Polyphony have
            also learned from GT7&#39;s launch issues, which should result in a
            better day 1 gameplay experience.
          </Paragraph>
          <Paragraph>
            Never played GT or are you a lapsed fan? It might be worth trying
            2024&#39;s My First Gran Turismo. Polyphony describe it as a
            &#39;free-to-play, beginner-friendly intro to the world of GT&#39;.
            Basically, it&#39;s an expanded demo with a limited number of cars
            and racetracks.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Otherwise, I would look to other PS Studios for your next
            first-party game. There&#39;s no confirmation Polyphony&#39;s next
            game is GT8, but it&#39;s a safe bet considering their track record,
            where their last 2 non-GT games were 2006&#39;s Tourist Trophy on
            PS2 and 1999&#39;s Omega Boost on PS1.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={gt7PSVR2}
            alt="GT7 on PSVR2"
            id="gt7-psvr2"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="gt7-psvr2" className="block text-center mb-8 md:ml-5">
            GT7&#39;s Optional VR Mode Via PSVR2
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Polyphony Digital" />
    </Container>
  );
}

export default PolyphonyDigitalPage;
