import React from 'react';
import { View, StyleSheet } from 'react-native';
import { 
  User, 
  Calendar, 
  Globe, 
  Home, 
  Building, 
  MapPin, 
  Phone, 
  Mail, 
  FileText, 
  Star, 
  Clock, 
  MessageCircle,
  Package,
  DollarSign,
  Train,
  AlertCircle,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
  Settings,
  Filter,
  Heart,
  X,
  Trash2
} from 'lucide-react-native';
import { colors } from '@/types/colors';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

export function Icon({ name, size = 24, color = colors.primary, style }: IconProps) {
  const iconProps = { size, color, style };

  switch (name) {
    // Profile icons
    case 'user':
      return <User {...iconProps} />;
    case 'calendar':
      return <Calendar {...iconProps} />;
    case 'globe':
      return <Globe {...iconProps} />;
    case 'home':
      return <Home {...iconProps} />;
    case 'building':
      return <Building {...iconProps} />;
    case 'map-pin':
      return <MapPin {...iconProps} />;
    case 'phone':
      return <Phone {...iconProps} />;
    case 'mail':
      return <Mail {...iconProps} />;
    case 'file-text':
      return <FileText {...iconProps} />;
    case 'star':
      return <Star {...iconProps} />;
    case 'clock':
      return <Clock {...iconProps} />;
    case 'message-circle':
      return <MessageCircle {...iconProps} />;
    case 'package':
      return <Package {...iconProps} />;
    case 'dollar-sign':
      return <DollarSign {...iconProps} />;
    case 'train':
      return <Train {...iconProps} />;
    case 'alert-circle':
      return <AlertCircle {...iconProps} />;
    case 'check-circle':
      return <CheckCircle {...iconProps} />;
    case 'x-circle':
      return <XCircle {...iconProps} />;
    case 'chevron-down':
      return <ChevronDown {...iconProps} />;
    case 'chevron-up':
      return <ChevronUp {...iconProps} />;
    case 'settings':
      return <Settings {...iconProps} />;
    case 'filter':
      return <Filter {...iconProps} />;
    case 'heart':
      return <Heart {...iconProps} />;
    case 'x':
      return <X {...iconProps} />;
    case 'trash-2':
      return <Trash2 {...iconProps} />;
    default:
      return <View style={[styles.placeholder, { width: size, height: size }]} />;
  }
}

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: colors.gray[200],
    borderRadius: 4,
  },
});

// Predefined icon sets for different contexts
export const IconSets = {
  profile: {
    user: { name: 'user', color: colors.primary },
    calendar: { name: 'calendar', color: colors.warning },
    globe: { name: 'globe', color: colors.secondary },
    home: { name: 'home', color: colors.success },
    building: { name: 'building', color: colors.error },
    mapPin: { name: 'map-pin', color: colors.success },
    phone: { name: 'phone', color: colors.secondary },
    mail: { name: 'mail', color: colors.warning },
    fileText: { name: 'file-text', color: colors.primary },
    star: { name: 'star', color: colors.warning },
    clock: { name: 'clock', color: colors.secondary },
  },
  job: {
    package: { name: 'package', color: colors.primary },
    dollarSign: { name: 'dollar-sign', color: colors.warning },
    train: { name: 'train', color: colors.success },
    clock: { name: 'clock', color: colors.secondary },
    calendar: { name: 'calendar', color: colors.primary },
    star: { name: 'star', color: colors.warning },
  },
  actions: {
    check: { name: 'check-circle', color: colors.success },
    x: { name: 'x-circle', color: colors.error },
    heart: { name: 'heart', color: colors.error },
    filter: { name: 'filter', color: colors.primary },
    settings: { name: 'settings', color: colors.secondary },
  },
}; 