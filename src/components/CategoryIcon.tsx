import {
  Code2,
  Film,
  GraduationCap,
  MessageSquare,
  Palette,
  PenTool,
  Search,
  Workflow,
} from 'lucide-react';
import type { CategoryInfo } from '../types/tool';

interface CategoryIconProps {
  name: CategoryInfo['iconName'];
  className?: string;
}

export function CategoryIcon({ name, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (name) {
    case 'MessageSquare':
      return <MessageSquare className={className} />;
    case 'PenTool':
      return <PenTool className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Workflow':
      return <Workflow className={className} />;
    default:
      return <MessageSquare className={className} />;
  }
}
