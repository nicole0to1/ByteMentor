import { BookOpen, Code, Database, Lightbulb as LightBulb, Users, Brain, Monitor, Briefcase, ChartLine as LineChart, Zap } from 'lucide-react-native';

export const CATEGORIES = [
  {
    id: 'coding',
    name: 'Coding',
    icon: Code,
  },
  {
    id: 'system-design',
    name: 'System Design',
    icon: Database,
  },
  {
    id: 'career-development',
    name: 'Career',
    icon: Briefcase,
  },
  {
    id: 'interviews',
    name: 'Interviews',
    icon: Users,
  },
  {
    id: 'leadership',
    name: 'Leadership',
    icon: LightBulb,
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    icon: Brain,
  },
  {
    id: 'web-development',
    name: 'Web Dev',
    icon: Monitor,
  },
  {
    id: 'best-practices',
    name: 'Best Practices',
    icon: Zap,
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills',
    icon: Users,
  },
  {
    id: 'performance',
    name: 'Performance',
    icon: LineChart,
  }
];