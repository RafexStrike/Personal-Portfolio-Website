import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { skills } from '../../data/skills';

export const SkillChart = ({ category }) => {
  const data = skills[category].map(skill => ({
    skill: skill.name,
    value: skill.proficiency,
    fullMark: 100,
  }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#3f2a55" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#9b7fd3', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#9b7fd3' }}
          />
          <Radar
            name="Skills"
            dataKey="value"
            stroke="#5b3e8a"
            fill="#5b3e8a"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
