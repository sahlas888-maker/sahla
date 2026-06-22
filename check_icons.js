import * as icons from 'lucide-react';

const usedIcons = [
  "Code", "Code2", "Cpu", "Wrench", "BookOpen", "ExternalLink", "Droplets", "Radio", "Car", 
  "Menu", "X", "Moon", "Sun", "Download", "Mail", "ArrowRight", "ArrowUp", "Heart", 
  "Briefcase", "Building2", "Calendar", "CheckCircle2", "GraduationCap", "Award", "Zap", 
  "Microchip", "Wifi", "Cloud", "Rocket", "Phone", "MapPin", "Send", "User"
];

const missing = usedIcons.filter(name => !icons[name]);
if (missing.length > 0) {
  console.log("Missing icons:", missing.join(", "));
} else {
  console.log("All icons are available.");
}
