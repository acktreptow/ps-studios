import { Metadata } from "next";
import Image from "next/image";
import concreteGenie from "../../../../public/images/dev-pages/concrete-genie.png";
import Container from "../../components/Container";
import Title from "../../components/Title";
import DeveloperButton from "../../components/DeveloperButton";
import SubTitle from "../../components/SubTitle";
import Paragraph from "../../components/Paragraph";
import ImageSection from "../../components/ImageSection";

export const metadata: Metadata = {
  title: "PixelOpus",
  description:
    "The history of PixelOpus, a former first-party developer for PlayStation Studios.",
};

function PixelopusPage(): JSX.Element {
  return (
    <Container>
      <Title title="PixelOpus" />
      <DeveloperButton
        developer="PixelOpus"
        urlPath="https://x.com/pixelopus"
      />
      <SubTitle subtitle="History" />
      <Paragraph>
        PixelOpus were a California-based developer internally formed in 2014
        under unique circumstances. In 2012, Thatgamecompany released PS3 indie
        adventure Journey to critical and commercial acclaim. This inspired
        Sony&#39;s Foster City Studio (now San Mateo Studio) to fund small
        development teams to try and emulate this success.
      </Paragraph>
      <Paragraph>
        One university they funded was Carnegie Mellon, which they gave PS Vitas
        to experiment with in 2013. 6 students were hired, along with 3 from San
        Jose State University and 2 industry vets, to form PixelOpus in 2014.
        That same year, they released Entwined for PS3, PS4, and Vita. The
        twin-stick rhythm title shadow-dropped at Sony&#39;s 2014 E3 showcase,
        but only received tepid critical and commercial success.
      </Paragraph>
      <Paragraph marginBottom={8}>
        PixelOpus followed Entwined with 2019&#39;s Concrete Genie on PS4. This
        award-winning action-adventure was inspired by Jet Set Radio and street
        art, but like Entwined, it wasn&#39;t a commercial hit. It was also
        PixelOpus&#39;s final game, as Sony closed them in 2023.
      </Paragraph>
      <ImageSection flexOnMdScreens={false}>
        <div>
          <SubTitle subtitle="My Analysis & Predictions" />
          <Paragraph>
            It&#39;s unsurprising that Sony closed PixelOpus as their
            singleplayer DNA clashed with the 2020-23 live-service push. Yet,
            titles like Concord and Fairgames showcase just how bad their
            live-service execution failed, resulting in large gaps between
            first-party releases. Like Japan Studio, which closed in 2021,
            PixelOpus would be more useful now than in 2023 as their AA titles
            would fill the gaps left by dead live services from other PS
            Studios.
          </Paragraph>
          <Paragraph>
            However, closing PixelOpus can still be justified. Unlike JS, their
            legacy amongst PlayStation fans is non-existent. JS IPs like
            Patapon, Everybody&#39;s Golf, and Gravity Rush don&#39;t sell
            millions, but do provide utility that goes beyond money as they keep
            the hardcore base engaged. PixelOpus games also don&#39;t sell, but
            aren&#39;t evangelized as a brand differentiator despite the awards.
          </Paragraph>
          <Paragraph marginBottom={8}>
            PixelOpus&#39;s expensive location also made it harder to keep them
            open, and their in-development PS5 title was a licensed IP in
            partnership with Sony Animation, which would incur extra fees/red
            tape. When considering all these factors, closing PixelOpus was
            still logical despite the failed live-service push.
          </Paragraph>
        </div>
        <div className="md:flex md:flex-col md:items-center">
          <Image
            src={concreteGenie}
            alt="Concrete Genie's PS4 cover art"
            id="concrete-genie"
            className="my-3 rounded-lg md:ml-5 md:max-w-xs lg:max-w-md"
          />
          <label htmlFor="concrete-genie" className="block text-center">
            Concrete Genie&#39;s PS4 Cover Art
          </label>
        </div>
      </ImageSection>
    </Container>
  );
}

export default PixelopusPage;
