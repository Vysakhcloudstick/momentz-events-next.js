import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ContactCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  colorScheme?: 'primary' | 'accent';
}

const ContactCard = ({ icon: Icon, title, children, colorScheme = 'primary' }: ContactCardProps) => {
  const iconColor = colorScheme === 'primary' ? 'text-primary' : 'text-accent';
  const bgColor = colorScheme === 'primary' ? 'bg-primary/10 group-hover:bg-primary/20' : 'bg-accent/10 group-hover:bg-accent/20';

  return (
    <Card className="group relative overflow-hidden border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-white/90 transition-all duration-500 shadow-lg hover:shadow-xl">
      <div className={`absolute inset-0 bg-gradient-to-br from-${colorScheme}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      <CardContent className="relative p-8 text-center">
        <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${bgColor} flex items-center justify-center transition-colors duration-300`}>
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-4">{title}</h3>
        <div className="space-y-2 text-slate-600">
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactCard;