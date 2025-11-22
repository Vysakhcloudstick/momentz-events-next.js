import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  // Kept colorScheme prop but hardcoded colors inside for theme consistency
  colorScheme?: 'primary' | 'accent'; 
}

const ContactCard = ({ icon: Icon, title, children, colorScheme = 'primary' }: ContactCardProps) => {
  // Compattō Theme Colors
  const primaryColor = '#BB9D77'; // Highlight/Icon Color
  const darkTextColor = '#3A332C'; // Title Text
  const secondaryTextColor = '#8C8681'; // Body Text/Children
  const borderColor = '#E5E0DA'; // Subtle Border Color

  // Since we only have one theme, we centralize the colors.
  // We use inline styles for the background/icon colors for robust theming.
  
  const iconStyle = { color: primaryColor };
  const bgStyle = { 
    backgroundColor: `${primaryColor}1A`, // Primary color with 10% opacity
    transition: 'background-color 300ms',
  };
  const hoverBgStyle = { 
    backgroundColor: `${primaryColor}33`, // Primary color with 20% opacity on hover
  };


  return (
    <Card 
      className={`
        group relative overflow-hidden 
        border-[${borderColor}] 
        bg-white/80 backdrop-blur-sm 
        transition-all duration-500 
        shadow-md hover:shadow-xl rounded-xl
      `}
      style={{ borderColor: borderColor }}
    >
      {/* Subtle Background Gradient on Hover */}
      <div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        style={{ 
          background: `radial-gradient(circle at top right, ${primaryColor}0D, transparent 70%)` 
        }}
      ></div>
      
      <CardContent className="relative p-8 text-center">
        {/* Icon Container */}
        <div 
          className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center`}
          style={bgStyle}
          onMouseOver={(e) => Object.assign(e.currentTarget.style, hoverBgStyle)}
          onMouseOut={(e) => Object.assign(e.currentTarget.style, bgStyle)}
        >
          <Icon className={`w-8 h-8`} style={iconStyle} />
        </div>
        
        {/* Title */}
        <h3 className={`text-xl font-semibold mb-4`} style={{ color: darkTextColor }}>{title}</h3>
        
        {/* Children Content */}
        <div 
          className="space-y-2"
          style={{ color: secondaryTextColor }} // Apply secondary text color to the content
        >
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactCard;