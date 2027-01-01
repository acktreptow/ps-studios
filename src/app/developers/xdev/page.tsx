import { Metadata } from "next";
import gamesData from "../../data/games.json";
import { Game } from "../../types/Game";
import Image from "next/image";
import tokon from "../../../../public/images/dev-pages/tokon.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";
import GamesSection from "../../components/GamesSection";

export const metadata: Metadata = {
  title: "XDev",
  description:
    "The history and future of XDev, a first-party developer for PlayStation Studios.",
};

const gamesArray: Game[] = gamesData;

function XDevpage(): JSX.Element {
  return (
    <Container>
      <Title title="XDev" />
      <DeveloperButton developer="XDev" urlPath="https://x.com/Sony_XDEV" />
      <SubTitle subtitle="History" />
      <Paragraph>
        Formed in 2000, XDev play a unique role within PS Studios as instead of
        developing games, they fund external studios to do so. This hands-off
        approach means XDev ship more games than other PS Studios and produce an
        eclectic selection from very different developers.
      </Paragraph>
      <Paragraph>
        So far, XDev have shipped 13 PS5 games. Their biggest successes are the
        surprise live-service juggernaut Helldivers 2 (Arrowhead Game Studios),
        and the AAA single-player blockbuster Death Stranding 2: On The Beach
        (Kojima Productions), showcasing the type of game PS Studios are known
        for. Both were commercially (especially HD2) and critically acclaimed.
      </Paragraph>
      <Paragraph>
        However, XDev partnerships have also resulted in some of the worst PS
        Studios offerings on PS5. Concord (Firewalk Studios) is the only
        first-party PS5 game with a 62 on Metacritic, which is the lowest score
        a PS Studios game has received on PS5. In contrast, 3 XDev second-party
        titles also scored a low of 62 - Destruction AllStars (Lucid Games),
        Firewall Ultra (First Contact Entertainment), and Lost Soul Aside
        (Ultizero Games). DSA and Firewall are also now unpurchasable as
        they&#39;ve had their servers shut down due to inactivity. Furthermore,
        for gamers who already purchased these titles, all single-player content
        outside of one offline DSA mode has also been locked out.
      </Paragraph>
      <Paragraph marginBottom={8}>
        2024 was XDev&#39;s highest yearly output at 4, but there was only 1 for
        2026 - Marvel Tōkon: Fighting Souls (Arc System Works), which scored a
        great 85 on Metacritic. Tōkon also shipped on PC, something XDev will be
        increasingly known for given what Sony recently announced.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            As of 2026, XDev are the only PS Studio whose single-player titles
            can come to PC. For example, Ghost of Yōtei (Sucker Punch), Saros
            (Housemarque), and Wolverine (Insomniac) will remain PS5 exclusive,
            even though their spiritual predecessors eventually came to PC. This
            strategy shift is a new opportunity for XDev, as PC players can now
            only look to them for the single-player titles PS Studios are known
            for.
          </Paragraph>
          <Paragraph>
            Coincidentally, XDev have also announced 2 titles that showcase
            their eclectic, but inconsistent PS5 output. Kena: Scars of Kosmora
            (Ember Lab) is an anticipated single-player action-adventure that
            the PC audience will likely pay more attention to, as it would be
            PS5-only if developed by an in-house PS studio. As a live-service
            shooter, 4:Loop (Bad Robot Games) was always PC-bound, but it faces
            an uphill battle due to the disdain Sony&#39;s hardcore base has for
            live services, and its 2 trailers were poorly received.
          </Paragraph>
          <Paragraph>
            Predicting future XDev titles is, however, difficult given their
            collaborative nature. Since 2021, they have also had European,
            American, and Japanese operations, allowing them to easily partner
            with studios in the industry&#39;s biggest regions. After all, no
            one saw Tōkon coming. Daba: Land Of Water Scar (Dark Star) for
            PS5/PC is also part of the China Hero Project. Again, this was
            unpredictable, as Sony rarely get involved with Chinese-developed
            titles beyond funding. Out of the 18 titles part of the initiative,
            Daba and LSA are the only ones Sony also published.
          </Paragraph>
          <Paragraph marginBottom={8}>
            With Sony&#39;s move away from PC though, it makes sense for XDev to
            ship more single-player titles like Kena/Daba, as they&#39;ll stand
            out even more now. Sony&#39;s refocus on console in turn also helps
            placate a hardcore PS5 base that&#39;s becoming increasingly
            disillusioned due to decisions like the live-service push, killing
            discs, etc.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={tokon}
            alt="Marvel Tōkon: Fighting Souls art design"
            id="tokon"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="tokon" className="block text-center mb-8 md:ml-5">
            Tōkon&#39;s Well-Received Art Design
          </label>
        </div>
      </ImageSection>
      <SubTitle subtitle="PS5 Games" marginBottom={5} />
      <GamesSection games={gamesArray} developer="XDev" />
    </Container>
  );
}

export default XDevpage;
