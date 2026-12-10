import {
  ShieldCheck, Box, BatteryCharging, Wrench, Layers, Zap, RefreshCw, Cpu, PlugZap,
  Gauge, Leaf, Thermometer, Sun, Recycle, Battery, Settings2,
} from 'lucide-react';

/** Icons selectable for catalog feature items (Design Settings / Cover). */
export const FEATURE_ICONS = {
  ShieldCheck, Box, BatteryCharging, Wrench, Layers, Zap, RefreshCw, Cpu, PlugZap,
  Gauge, Leaf, Thermometer, Sun, Recycle, Battery, Settings2,
};

export const getIcon = (name) => FEATURE_ICONS[name] ?? ShieldCheck;
