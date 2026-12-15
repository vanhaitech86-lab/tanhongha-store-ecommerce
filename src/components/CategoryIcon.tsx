import React from 'react';
import {
  Laptop,
  Gamepad2,
  Cable,
  Cpu,
  MonitorPlay,
  Layers,
  Briefcase,
  Server,
  Monitor,
  LayoutGrid,
  CircuitBoard,
  Sparkles,
  Apple,
  Keyboard,
  Printer,
  HardDrive,
  Headphones,
  Fan,
  Wifi,
  Home,
  Building2,
  Wrench,
  Copy,
  Scissors,
  ScanLine,
  Banknote,
  Package,
  RefreshCw,
  BatteryCharging,
  Fingerprint,
  PhoneCall,
  Smartphone,
  Projector,
  Camera,
  Barcode,
} from 'lucide-react';

interface CategoryIconProps {
  iconKey: string;
  size?: number;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ iconKey, size = 15 }) => {
  const props = { size, strokeWidth: 1.9 };
  switch (iconKey) {
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'projector':
      return <Projector {...props} />;
    case 'camera':
      return <Camera {...props} />;
    case 'barcode':
      return <Barcode {...props} />;
    case 'battery':
      return <BatteryCharging {...props} />;
    case 'fingerprint':
      return <Fingerprint {...props} />;
    case 'phone-call':
      return <PhoneCall {...props} />;
    case 'copy':
      return <Copy {...props} />;
    case 'scissors':
      return <Scissors {...props} />;
    case 'scan':
      return <ScanLine {...props} />;
    case 'banknote':
      return <Banknote {...props} />;
    case 'package':
      return <Package {...props} />;
    case 'refresh':
      return <RefreshCw {...props} />;
    case 'gamepad':
      return <Gamepad2 {...props} />;
    case 'laptop':
      return <Laptop {...props} />;
    case 'cable':
      return <Cable {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'monitor-play':
      return <MonitorPlay {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'monitor':
      return <Monitor {...props} />;
    case 'grid':
      return <LayoutGrid {...props} />;
    case 'circuit':
      return <CircuitBoard {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'apple':
      return <Apple {...props} />;
    case 'keyboard':
      return <Keyboard {...props} />;
    case 'printer':
      return <Printer {...props} />;
    case 'hard-drive':
      return <HardDrive {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'fan':
      return <Fan {...props} />;
    case 'wifi':
      return <Wifi {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    default:
      return <Laptop {...props} />;
  }
};
