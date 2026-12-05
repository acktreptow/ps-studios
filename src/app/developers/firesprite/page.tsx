import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import untilDawn2 from "../../../../public/images/dev-pages/until-dawn-2.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "Firesprite",
  description:
    "The history and future of Firesprite, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function FirespritePage(): JSX.Element {
  return (
    <Container>
      <Title title="Firesprite" />
      <DeveloperButton
        developer="Firesprite"
        urlPath="https://firesprite.com/"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        Founded in 2012, Firesprite are a Liverpool-based developer formed by
        ex-Studio Liverpool (previously Psygnosis) employees after Sony closed
        the studio weeks earlier to reduce EU headcount. Firesprite&#39;s first
        major game was 2018&#39;s The Persistence, which launched on PS4 as well
        as Xbox One and Nintendo Switch, since Sony wouldn&#39;t acquire
        Firesprite until 2021.
      </Paragraph>
      <Paragraph>
        So far, Firesprite have released 2 PS5 games - an enhanced port of The
        Persistence in 2021, and flagship PSVR2 launch title Horizon Call of the
        Mountain in 2023. Neither was particularly well-received, critically or
        commercially. In fact, Firesprite have the lowest average Metacritic
        score (75) out of the still-open PS Studios who&#39;ve shipped a PS5
        title (Firewalk Studios only shipped Concord, which scored 62).
      </Paragraph>
      <Paragraph marginBottom={8}>
        Crunch was also necessary to ship Horizon VR despite its reception, all
        but 1 founder and many other staff left once retention bonuses were paid
        out, and layoffs then took place a year later, in 2024, after reports
        that their unannounced live-service Twisted Metal game was cancelled.
        Essentially, Firesprite&#39;s short history as a PS Studio couldn&#39;t
        have begun much worse.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Despite a turbulent start under Sony, Firesprite announced Until
            Dawn 2 in 2026 for a January 2027 launch. It&#39;s a standalone
            sequel to 2015&#39;s Until Dawn on PS4, which is still highly
            regarded as one of the best in the interactive horror genre.
          </Paragraph>
          <Paragraph>
            UD2&#39;s initial trailers were mostly well received aside from its
            character models, with particular excitement for the story, as AdHoc
            Studio (the developer behind the excellently received interactive
            drama, Dispatch) are co-writing it. However, Firesprite still face
            an uphill battle.
          </Paragraph>
          <Paragraph>
            UD2 is being made by a studio that&#39;s suffered layoffs, loss of
            leadership, game cancellations, and haven&#39;t shipped a game above
            80 on Metacritic. UD&#39;s remake on PS5/PC by Ballistic Moon also
            damaged confidence in Sony&#39;s stewardship of the IP, as most felt
            the 2024 remake was inferior to the 2015 original and its poor sales
            led to BM closing.
          </Paragraph>
          <Paragraph marginBottom={8}>
            Considering these factors, as well as others like the inopportune
            January release for a horror game and weak economy, there&#39;s a
            very good chance that UD2 fails critically and/or commercially. If
            either were to happen, not only would this solidify Firesprite&#39;s
            track record on PS5 as a failure, but it may well be the final nail
            in the coffin for a studio that haven&#39;t shown any reason why
            their fortunes will change on the upcoming PS6, making closure a
            logical outcome.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={untilDawn2}
            alt="Until Dawn 2 Tropical Setting"
            id="until-dawn-2"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="until-dawn-2" className="block text-center mb-8">
            Until Dawn 2&#39;s Tropical Setting
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="Firesprite" />
    </Container>
  );
}

export default FirespritePage;
