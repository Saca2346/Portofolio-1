import React from 'react';
import {
  SiPython,
  SiArduino,
  SiGithub,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiFigma,
  SiRaspberrypi,
  SiCplusplus,
  SiRust,
} from 'react-icons/si';
import {
  Cpu, Code2, Terminal, PenTool, Wrench, Shield, Monitor, Printer,
  GraduationCap, BookOpen, CalendarDays, BadgeCheck, Languages,
  CheckCircle2, Settings, CircuitBoard, Box, BarChart3, Brain,
  Cloud, FileCheck, Award,
} from 'lucide-react';

// ─── Custom MATLAB Icon (SiMathworks may not exist in all versions) ─────────

const MatlabIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2 20L8 8l4 6 4-10 6 16" />
    <path d="M8 8l2-4" />
  </svg>
);

// ─── Custom STM32 / Microcontroller Icon ────────────────────────────────────

const Stm32Icon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="5" y="5" width="14" height="14" rx="2" />
    <circle cx="12" cy="12" r="3" />
    <line x1="5" y1="9" x2="2" y2="9" />
    <line x1="5" y1="15" x2="2" y2="15" />
    <line x1="19" y1="9" x2="22" y2="9" />
    <line x1="19" y1="15" x2="22" y2="15" />
    <line x1="9" y1="5" x2="9" y2="2" />
    <line x1="15" y1="5" x2="15" y2="2" />
    <line x1="9" y1="19" x2="9" y2="22" />
    <line x1="15" y1="19" x2="15" y2="22" />
  </svg>
);

// ─── Custom SolidWorks / CAD Icon ───────────────────────────────────────────

const CadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
    <path d="M12 12l8-4.5" />
    <path d="M12 12v9" />
    <path d="M12 12L4 7.5" />
  </svg>
);

// ─── Custom VS Code Icon ────────────────────────────────────────────────────

const VsCodeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.5 0L9 7.5 4.5 4 1 5.5v13L4.5 20 9 16.5 17.5 24 23 21.5V2.5L17.5 0zM4.5 14.5V9.5L7 12l-2.5 2.5zM17.5 18l-6-6 6-6v12z" />
  </svg>
);

// ─── Icon Map ───────────────────────────────────────────────────────────────

type IconComponent = React.FC<{ className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  // Brand icons (react-icons/si)
  python: ({ className }) => <SiPython className={className} />,
  arduino: ({ className }) => <SiArduino className={className} />,
  github: ({ className }) => <SiGithub className={className} />,
  react: ({ className }) => <SiReact className={className} />,
  tailwind: ({ className }) => <SiTailwindcss className={className} />,
  javascript: ({ className }) => <SiJavascript className={className} />,
  figma: ({ className }) => <SiFigma className={className} />,
  raspberrypi: ({ className }) => <SiRaspberrypi className={className} />,
  cplusplus: ({ className }) => <SiCplusplus className={className} />,

  rust: ({ className }) => <SiRust className={className} />,

  // Custom icons
  matlab: MatlabIcon,
  stm32: Stm32Icon,
  solidworks: CadIcon,
  cad: CadIcon,
  vscode: VsCodeIcon,

  // Lucide icons
  cpu: ({ className }) => <Cpu className={className} />,
  code: ({ className }) => <Code2 className={className} />,
  terminal: ({ className }) => <Terminal className={className} />,
  penTool: ({ className }) => <PenTool className={className} />,
  wrench: ({ className }) => <Wrench className={className} />,
  shield: ({ className }) => <Shield className={className} />,
  monitor: ({ className }) => <Monitor className={className} />,
  '3dprint': ({ className }) => <Printer className={className} />,
  pcb: ({ className }) => <CircuitBoard className={className} />,
  sensor: ({ className }) => <Box className={className} />,
  settings: ({ className }) => <Settings className={className} />,
  brain: ({ className }) => <Brain className={className} />,
  chart: ({ className }) => <BarChart3 className={className} />,
  cloud: ({ className }) => <Cloud className={className} />,
  training: ({ className }) => <CheckCircle2 className={className} />,
  award: ({ className }) => <Award className={className} />,

  // Activity / Category icons
  graduationCap: ({ className }) => <GraduationCap className={className} />,
  bookOpen: ({ className }) => <BookOpen className={className} />,
  calendarDays: ({ className }) => <CalendarDays className={className} />,
  badgeCheck: ({ className }) => <BadgeCheck className={className} />,
  languages: ({ className }) => <Languages className={className} />,
  checkCircle: ({ className }) => <CheckCircle2 className={className} />,
  fileCheck: ({ className }) => <FileCheck className={className} />,
};

/**
 * Returns a React icon component for the given key string.
 * Falls back to a Terminal icon if the key is not found.
 */
export function getIcon(iconKey: string): IconComponent {
  return ICON_MAP[iconKey] || ICON_MAP['terminal'];
}

// ─── Category Style Helper ──────────────────────────────────────────────────

const CATEGORY_STYLES: Record<string, string> = {
  Programming: 'bg-violet-50 text-violet-700 border-violet-200',
  'Web Development': 'bg-blue-50 text-blue-700 border-blue-200',
  AI: 'bg-purple-50 text-purple-700 border-purple-200',
  Cybersecurity: 'bg-red-50 text-red-700 border-red-200',
  'Embedded Systems': 'bg-amber-50 text-amber-700 border-amber-200',
  Cloud: 'bg-sky-50 text-sky-700 border-sky-200',
  Language: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Finance: 'bg-teal-50 text-teal-700 border-teal-200',
  Training: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function getCategoryStyle(category: string): string {
  return CATEGORY_STYLES[category] || 'bg-slate-50 text-slate-600 border-slate-200';
}

// ─── Status Style Helper ────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, { bg: string; text: string; dot: string }> = {
  Verified: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  'Pending Proof': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  'Training Exposure': { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
};

export function getStatusStyle(status: string): { bg: string; text: string; dot: string } {
  return STATUS_STYLES[status] || STATUS_STYLES['Training Exposure'];
}

// ─── Activity Type Icon Key Helper ──────────────────────────────────────────

const ACTIVITY_TYPE_ICONS: Record<string, string> = {
  Scholarship: 'graduationCap',
  Event: 'calendarDays',
  Program: 'bookOpen',
  Competition: 'award',
  Training: 'checkCircle',
  Certification: 'badgeCheck',
  Community: 'languages',
};

export function getActivityTypeIcon(type: string): string {
  return ACTIVITY_TYPE_ICONS[type] || 'checkCircle';
}

// ─── Skill Group Hover Color Helper ─────────────────────────────────────────

const HOVER_COLOR_MAP: Record<string, { iconBg: string; iconText: string }> = {
  blue: { iconBg: 'group-hover:bg-blue-50', iconText: 'group-hover:text-blue-600' },
  amber: { iconBg: 'group-hover:bg-amber-50', iconText: 'group-hover:text-amber-600' },
  emerald: { iconBg: 'group-hover:bg-emerald-50', iconText: 'group-hover:text-emerald-600' },
  sky: { iconBg: 'group-hover:bg-sky-50', iconText: 'group-hover:text-sky-600' },
  violet: { iconBg: 'group-hover:bg-violet-50', iconText: 'group-hover:text-violet-600' },
};

export function getHoverColor(color: string): { iconBg: string; iconText: string } {
  return HOVER_COLOR_MAP[color] || HOVER_COLOR_MAP['blue'];
}
