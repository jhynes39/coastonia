import {
  BadgeCheck,
  CloudUpload,
  Cog,
  TrendingUp,
} from "lucide-react";

const capabilities = [
  {
    title: "Build",
    description: "Reliable platforms",
    icon: Cog,
  },
  {
    title: "Modernize",
    description: "Legacy systems",
    icon: CloudUpload,
  },
  {
    title: "Operate",
    description: "Production confidently",
    icon: BadgeCheck,
  },
  {
    title: "Improve",
    description: "Engineering effectiveness",
    icon: TrendingUp,
  },
];

export default function ServicesCapabilitiesGraphic() {
  return (
    <div
      className="servicesCapabilitiesGraphic"
      aria-label="Coastonia engineering capabilities"
    >
      {capabilities.map((capability) => {
        const Icon = capability.icon;

        return (
          <div className="servicesCapabilityTile" key={capability.title}>
            <div className="servicesCapabilityIcon">
              <Icon size={42} aria-hidden="true" />
            </div>

            <h3>{capability.title}</h3>

            <p>{capability.description}</p>
          </div>
        );
      })}
    </div>
  );
}
