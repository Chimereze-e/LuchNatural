import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageLayout from '../components/base/PageLayout';
import PhotoNote from '../components/base/PhotoNote';
import { business } from '../config/business';

const image = (file) => `${import.meta.env.BASE_URL}images/${file}`;

// Sample text that shows the layout until config/business.js is filled in.
const sampleStory =
  '[Sample text: add when LuchNatural started, where it is based, and what made its founder ' +
  'decide to make skincare. Two or three sentences work well here.]';

const sampleBio = [
  '[Name] is the CEO of LuchNatural. [Name] started working in skincare in [year], after ' +
    '[what sparked the interest: a personal skin problem, a family recipe, a course].',
  'Before LuchNatural, [Name] worked in [previous work or studies]. That experience shaped how ' +
    'the business runs today, from [how ingredients are chosen] to [how customers are looked after].',
  'Today [Name] leads [what the CEO does day to day]. Outside work, [Name] enjoys [a hobby or ' +
    'interest that helps customers get to know the person behind the brand].',
];

const paragraphs = (text) => text.split('\n').filter(Boolean);

export default function About() {
  const bio = business.ceoBio ? paragraphs(business.ceoBio) : sampleBio;
  const story = paragraphs(business.story || sampleStory);

  return (
    <PageLayout>
      <Container className="page">
        <section className="split">
          <img
            src={image('cleanser-scene.jpg')}
            alt="Jar of Botanical Clarifying Cleanser on a wooden counter beside a LuchNatural bowl"
          />
          <div>
            <h1>About LuchNatural</h1>
            <p>
              LuchNatural is a skincare brand for people who want a simple routine they can keep up
              with. The range has a cleanser, a toner, a cream and an oil, so you can use them
              together or just pick up the one you need.
            </p>
            <p>
              Not sure where to start, what a product does, or whether it suits you? Ask us before
              you order, and we'll help you choose.
            </p>
            {story.map(text => <p key={text}>{text}</p>)}
            <Button as={Link} to="/products" variant="success">Shop Products</Button>
          </div>
        </section>

        <section className="split split-reverse">
          <img
            src={image(business.ceoPhoto || 'ceo-placeholder.svg')}
            alt={business.ceoPhoto ? `${business.ceoName}, CEO of LuchNatural` : 'Placeholder drawing for the CEO photo'}
          />
          <div>
            <h2>{business.ceoName || '[CEO name]'}</h2>
            <p className="split-role">CEO, LuchNatural</p>
            {bio.map(text => <p key={text}>{text}</p>)}
          </div>
        </section>
        <PhotoNote />
      </Container>
    </PageLayout>
  );
}
