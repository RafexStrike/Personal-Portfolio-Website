import { useState } from 'react';
import { Card } from '../ui/Card';
import { SkillChart } from './SkillChart';
import { skills } from '../../data/skills';

export const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    tools: 'Tools & Others'
  };

  const renderSkillBadges = (categorySkills) => {
    return categorySkills.map(skill => (
      <span
        key={skill.name}
        className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30"
      >
        {skill.name}
      </span>
    ));
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto">
        <h2 className="section-heading">Technical Skills</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.entries(categories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`px-4 py-2 rounded-full transition-colors ${
                    activeCategory === key
                      ? 'bg-primary text-white'
                      : 'bg-surface hover:bg-primary/20 text-gray-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <SkillChart category={activeCategory} />
          </Card>

          <div className="space-y-6">
            {Object.entries(categories).map(([key, label]) => (
              <Card key={key}>
                <h3 className="text-xl font-semibold mb-4">{label}</h3>
                <div className="flex flex-wrap gap-2">
                  {renderSkillBadges(skills[key])}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
