import { Metadata } from "next";
import Image from "next/image";
import gunsUpGameplay from "../../../../public/images/dev-pages/guns-up.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";

export const metadata: Metadata = {
  title: "Valkyrie Entertainment",
  description:
    "The history and future of Valkyrie Entertainment, a first-party developer for PlayStation Studios.",
};

function ValkyrieEntertainmentPage(): JSX.Element {
  return (
    <Container>
      <Title title="Valkyrie Entertainment" />
      <DeveloperButton
        developer="Valkyrie"
        urlPath="https://www.valkyrie-entertainment.com/"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        Valkyrie Entertainment are a Seattle-based developer founded in 2002,
        but only acquired by Sony in 2021. Haven&#39;t heard of Valkyrie or
        their games? That&#39;s because they&#39;re a support studio for titles
        developed at other PlayStation first-party studios.
      </Paragraph>
      <Paragraph>
        On PS5, Valkyrie supported 2022&#39;s God of War: Ragnarök from Santa
        Monica Studio and 2024&#39;s ill-fated Concord from Firewalk Studios.
        They also have an extensive history supporting the inFamous (Sucker
        Punch) and Twisted Metal (Eat Sleep Play) IPs during the PS3/PS4
        generations, and even contributed to many Xbox IPs pre-acquisition, such
        as Forza Motorsport (Turn 10) and State of Decay (Undead Labs).
      </Paragraph>
      <Paragraph marginBottom={8}>
        Despite the 20+ year history, Valkyrie have only been the main developer
        on the digital-only title &#39;Guns Up!&#39; for PSN (2015), PC (2018)
        and mobile (2022). This free-to-play tower defense shooter was a
        commercial disappointment and only received a 54 on Metacritic, which is
        lower than every PS5 first-party title (Concord is currently the lowest
        at 62) and even every XDev partnership (Destruction AllStars, Firewall
        Ultra, and Lost Soul Aside are also the lowest second-party titles at
        62).
      </Paragraph>
      <ImageSection flexOnMdScreens={true}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Valkyrie&#39;s support studio status means they haven&#39;t shipped
            their own PS5 game. Considering the critical and commercial failure
            of Guns Up!, which had its PSN/PC and mobile servers shut down in
            2023 and 2026 respectively, making it unplayable as it was
            online-only, it&#39;s also unlikely that they&#39;ll ever get a
            chance to. Furthermore, Valkyrie haven&#39;t shown any signs that
            they even want to.
          </Paragraph>
          <Paragraph marginBottom={8}>
            If you&#39;re looking for your next great first-party PS5 game to
            play, you can safely ignore Valkyrie Entertainment. Especially if
            their unoptimized, bare-bones website is anything to go by, it&#39;s
            more likely Valkyrie close. Though that&#39;s also highly unlikely.
          </Paragraph>
        </div>
        <div>
          <Image
            src={gunsUpGameplay}
            alt="Guns Up! gameplay"
            id="guns-up"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="guns-up" className="block text-center">
            Guns Up! Gameplay
          </label>
        </div>
      </ImageSection>
    </Container>
  );
}

export default ValkyrieEntertainmentPage;
