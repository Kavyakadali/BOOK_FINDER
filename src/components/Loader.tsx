import { Loader2 } from "lucide-react";

interface LoaderProps {
  text?: string;
}

const Loader: React.FC<LoaderProps> = ({ text = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-10">
    <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-3" />
    <p className="text-gray-600 font-medium">{text}</p>
  </div>
);

export default Loader;
