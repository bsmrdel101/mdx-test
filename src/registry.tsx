import { AbilityScore } from './components/AbilityScore';
import Row from './components/Row';


const h1 = (props: any) => <h1>{ props.children }</h1>;
const h2 = (props: any) => <h2>{ props.children }</h2>;
const h3 = (props: any) => <h3>{ props.children }</h3>;
const h4 = (props: any) => <h4>{ props.children }</h4>;
const h5 = (props: any) => <h5>{ props.children }</h5>;
const h6 = (props: any) => <h6>{ props.children }</h6>;
const p = (props: any) => <p>{ props.children }</p>;

export const components = {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  AbilityScore: {
    component: AbilityScore,
    attributes: ['name', 'score']
  },
  Row: {
    component: Row,
    attributes: ['gap', 'layout']
  },
};
