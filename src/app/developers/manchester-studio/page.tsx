import { Metadata } from "next";
import Image from "next/image";
import csar from "../../../../public/images/dev-pages/combat-search-and-rescue.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";

export const metadata: Metadata = {
  title: "Manchester Studio",
  description:
    "The history of Manchester Studio, a former first-party developer for PlayStation Studios.",
};

function ManchesterStudioPage(): JSX.Element {
  return (
    <Container>
      <Title title="Manchester Studio" />
      <DeveloperButton
        developer="Manchester"
        urlPath="https://playstation-studios.fandom.com/wiki/Manchester_Studio"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        In 2015, Sony created Manchester Studio (originally North West Studio)
        to develop AAA games for PSVR. Their only game was the unannounced
        &#39;CSAR: Combat, Search, and Rescue&#39;, where the player would fly a
        helicopter around shooting enemies and rescuing civilians from them.
      </Paragraph>
      <Paragraph>
        Unfortunately, CSAR&#39;s development struggled on vital decisions like
        art style and basic gameplay. The co-lead designers also worked in
        London - only visiting the studio around once a week and micromanaging
        the many prototypes when there. Hires were made in London to streamline
        development, but this actually resulted in a further breakdown in
        communications.
      </Paragraph>
      <Paragraph marginBottom={8}>
        Despite these issues, Sony left MS alone due to its small 30-person
        headcount in a rented space. However, when Hermen Hulst took over PS
        Studios in 2019, he reviewed the entire portfolio. Even with cheap
        running costs, Hulst didn&#39;t like CSAR&#39;s lack of progress after 5
        years. Combined with PSVR&#39;s ending lifecycle with the upcoming
        arrival of PS5 and PSVR2, Hulst cancelled CSAR and closed MS in February
        2020.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            Sony have closed 8 studios since PS5 launched, with MS
            unsurprisingly closing even earlier (February 2020), as most in
            Hulst&#39;s position would&#39;ve done the same. By 2020, PSVR was
            years past its peak in popularity. Therefore, even if CSAR shipped,
            there was no money to be made from its inevitable low sales.
          </Paragraph>
          <Paragraph>
            CSAR could&#39;ve moved to PSVR2, but this meant a February 2023
            release at the earliest. An 8-year cycle for a VR game by an
            unproven studio, but who already had a track record of development
            issues for their debut title, makes no fiscal sense. Furthermore,
            PSVR2 wouldn&#39;t have improved sales. Even AAA IPs like Horizon
            performed so poorly that PS Studios haven&#39;t shipped a
            first-party PSVR2 title since launch (XDev did ship Firewall Ultra,
            but the online-only second-party game performed so poorly that it
            had its servers closed and was removed from sale).
          </Paragraph>
          <Paragraph marginBottom={8}>
            It&#39;s a shame when studios close, but the unfortunate reality is
            that it made sense to shut down MS and that they were the first PS
            Studio to fall in the PS5 era. According to a post-closure exposé,
            even former devs recognize it was the logical choice and don&#39;t
            blame Sony.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={csar}
            alt="CSAR concept art"
            id="csar-concept-art"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="csar-concept-art" className="block text-center">
            CSAR&#39;s Only Concept Art
          </label>
        </div>
      </ImageSection>
    </Container>
  );
}

export default ManchesterStudioPage;
