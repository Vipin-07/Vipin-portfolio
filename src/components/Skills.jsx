import { skillGroups } from '../data/portfolioData.js'
import Kicker from './Kicker.jsx'

export default function Skills(){
 return <section id="skills" className="section-standard">
  <div className="max-w-wrap mx-auto px-6 md:px-8">
    <Kicker>Skills</Kicker><h2 className="section-heading">Technical toolkit</h2>
    <p className="section-description">Technologies and concepts I have worked with through coursework and projects.</p>
    <div className="skills-clear-grid">{skillGroups.map(group=><article key={group.title}><h3>{group.title}</h3><p>{group.blurb}</p><ul>{group.items.map(item=><li key={item.name}>{item.name}</li>)}</ul></article>)}</div>
  </div>
 </section>
}
